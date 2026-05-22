import React, { useState, useMemo } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Dimensions,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';

const { width, height } = Dimensions.get('window');

interface OrdersScreenProps {
  navigation?: {
    navigate: (screenName: string, params?: any) => void;
    goBack: () => void;
  };
  route?: {
    params?: {
      tip?: number;
    };
  };
}

const OrdersScreen: React.FC<OrdersScreenProps> = ({ navigation, route }) => {
  const { theme, isDark } = useTheme();
  const { cartItems, cartSubtotal, placeOrder } = useCart();
  
  // Custom states
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card' | 'upi'>('upi');
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [confirmedOrderDetails, setConfirmedOrderDetails] = useState<any>(null);

  // Math breakdown
  const riderTip = route?.params?.tip || 0.00;
  const taxes = useMemo(() => parseFloat((cartSubtotal * 0.18).toFixed(2)), [cartSubtotal]); // 18% GST
  const deliveryFee = cartSubtotal > 0 ? 2.00 : 0.00;
  const grandTotal = useMemo(() => {
    return parseFloat((cartSubtotal + taxes + deliveryFee + riderTip).toFixed(2));
  }, [cartSubtotal, taxes, deliveryFee, riderTip]);

  const handlePlaceOrder = () => {
    const placed = placeOrder();
    if (placed) {
      setConfirmedOrderDetails(placed);
      setOrderConfirmed(true);
    } else {
      // Fallback if user navigates to order screen with an empty cart
      navigation?.navigate('Home');
    }
  };

  if (orderConfirmed) {
    // Gorgeous high-fidelity Order Confirmed Celebration screen!
    return (
      <SafeAreaView style={[styles.confirmedContainer, { backgroundColor: theme.background }]}>
        <StatusBar barStyle={theme.dark ? 'light-content' : 'dark-content'} backgroundColor={theme.background} />
        
        <View style={styles.celebrationContent}>
          {/* Animated look Green Circle checkmark */}
          <View style={[styles.successCircle, { backgroundColor: theme.success }]}>
            <Ionicons name="checkmark-sharp" size={60} color="#FFFFFF" />
          </View>

          <Text style={[styles.successTitle, { color: theme.text }]}>Order Placed Successfully!</Text>
          <Text style={[styles.successSubtitle, { color: theme.subtext }]}>
            Your order is being sent to {confirmedOrderDetails?.restaurantName}. Prepare your appetite!
          </Text>

          {/* Detailed summary inside the confirmation card */}
          <View style={[styles.successCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <View style={styles.successCardRow}>
              <Text style={[styles.successCardLabel, { color: theme.subtext }]}>Order ID</Text>
              <Text style={[styles.successCardValue, { color: theme.text }]}>{confirmedOrderDetails?.id}</Text>
            </View>
            <View style={styles.successCardRow}>
              <Text style={[styles.successCardLabel, { color: theme.subtext }]}>Estimated Time</Text>
              <Text style={[styles.successCardValue, { color: theme.primary, fontWeight: '800' }]}>30-40 mins</Text>
            </View>
            <View style={styles.successCardRow}>
              <Text style={[styles.successCardLabel, { color: theme.subtext }]}>Amount Paid</Text>
              <Text style={[styles.successCardValue, { color: theme.text }]}>${confirmedOrderDetails?.total.toFixed(2)}</Text>
            </View>
            <View style={[styles.divider, { backgroundColor: theme.divider }]} />
            <Text style={[styles.successCardFooter, { color: theme.subtext }]}>
              Delivering to your registered Home address.
            </Text>
          </View>

          {/* Delivery Boy Dispatch Animation simulation */}
          <View style={styles.dispatchView}>
            <Text style={styles.scooterEmoji}>🛵💨</Text>
            <Text style={[styles.dispatchText, { color: theme.text }]}>Chef is preparing your meal...</Text>
          </View>
        </View>

        {/* Back Home Action */}
        <View style={styles.successFooter}>
          <TouchableOpacity
            onPress={() => {
              setOrderConfirmed(false);
              navigation?.navigate('Home');
            }}
            style={[styles.payButton, { backgroundColor: theme.primary, shadowColor: theme.primary }]}
          >
            <Text style={styles.payButtonText}>Done & Back Home</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.dark ? 'light-content' : 'dark-content'} backgroundColor={theme.background} />
      
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: theme.divider }]}>
        <TouchableOpacity
          onPress={() => navigation?.goBack()}
          style={[styles.backCircle, { backgroundColor: theme.surface, borderColor: theme.border }]}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={22} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Review Checkout</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Delivery Address Card */}
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Ionicons name="navigate" size={18} color={theme.primary} />
            <Text style={[styles.cardHeaderTitle, { color: theme.text, marginLeft: 8 }]}>Delivering To</Text>
          </View>
          <Text style={[styles.addressText, { color: theme.text }]}>Home • Flat 402, Block A</Text>
          <Text style={[styles.addressSubText, { color: theme.subtext }]}>Greenwood Apartments, Sector 45, Gurgaon</Text>
        </View>

        {/* Order Details list */}
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={[styles.cardHeaderTitle, { color: theme.text, marginBottom: 12 }]}>Order Summary</Text>
          
          {cartItems.length === 0 ? (
            <Text style={{ color: theme.subtext, fontSize: 13 }}>No items to checkout.</Text>
          ) : (
            cartItems.map((item) => (
              <View key={item.id} style={styles.summaryItemRow}>
                <Text style={[styles.summaryItemText, { color: theme.text }]}>
                  {item.quantity}x  {item.name}
                </Text>
                <Text style={[styles.summaryItemPrice, { color: theme.text }]}>
                  ${(item.price * item.quantity).toFixed(2)}
                </Text>
              </View>
            ))
          )}
        </View>

        {/* Payment Options Row */}
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={[styles.cardHeaderTitle, { color: theme.text, marginBottom: 12 }]}>Choose Payment Mode</Text>
          
          {/* UPI */}
          <TouchableOpacity
            onPress={() => setPaymentMethod('upi')}
            style={[styles.paymentMethodRow, paymentMethod === 'upi' && [styles.paymentMethodActive, { borderColor: theme.primary, backgroundColor: theme.primaryLight }]]}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="phone-portrait-sharp" size={18} color={theme.primary} />
              <Text style={[styles.paymentText, { color: theme.text }]}>Google Pay / PhonePe (UPI)</Text>
            </View>
            <Ionicons
              name={paymentMethod === 'upi' ? "checkmark-circle" : "ellipse-outline"}
              size={18}
              color={paymentMethod === 'upi' ? theme.primary : theme.subtext}
            />
          </TouchableOpacity>

          {/* Card */}
          <TouchableOpacity
            onPress={() => setPaymentMethod('card')}
            style={[styles.paymentMethodRow, paymentMethod === 'card' && [styles.paymentMethodActive, { borderColor: theme.primary, backgroundColor: theme.primaryLight }]]}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="card" size={18} color={theme.primary} />
              <Text style={[styles.paymentText, { color: theme.text }]}>Credit / Debit Card</Text>
            </View>
            <Ionicons
              name={paymentMethod === 'card' ? "checkmark-circle" : "ellipse-outline"}
              size={18}
              color={paymentMethod === 'card' ? theme.primary : theme.subtext}
            />
          </TouchableOpacity>

          {/* COD */}
          <TouchableOpacity
            onPress={() => setPaymentMethod('cod')}
            style={[styles.paymentMethodRow, paymentMethod === 'cod' && [styles.paymentMethodActive, { borderColor: theme.primary, backgroundColor: theme.primaryLight }]]}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="cash" size={18} color={theme.primary} />
              <Text style={[styles.paymentText, { color: theme.text }]}>Cash on Delivery (COD)</Text>
            </View>
            <Ionicons
              name={paymentMethod === 'cod' ? "checkmark-circle" : "ellipse-outline"}
              size={18}
              color={paymentMethod === 'cod' ? theme.primary : theme.subtext}
            />
          </TouchableOpacity>
        </View>

        {/* Detailed Bill Payment Break down with Taxes */}
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={[styles.cardHeaderTitle, { color: theme.text, marginBottom: 12 }]}>Bill Details</Text>
          
          <View style={styles.billRow}>
            <Text style={[styles.billLabel, { color: theme.subtext }]}>Item Subtotal</Text>
            <Text style={[styles.billPrice, { color: theme.text }]}>${cartSubtotal.toFixed(2)}</Text>
          </View>

          <View style={styles.billRow}>
            <Text style={[styles.billLabel, { color: theme.subtext }]}>GST & Restaurant Taxes (18%)</Text>
            <Text style={[styles.billPrice, { color: theme.text }]}>${taxes.toFixed(2)}</Text>
          </View>

          <View style={styles.billRow}>
            <Text style={[styles.billLabel, { color: theme.subtext }]}>Delivery Charges</Text>
            <Text style={[styles.billPrice, { color: theme.text }]}>${deliveryFee.toFixed(2)}</Text>
          </View>

          {riderTip > 0 && (
            <View style={styles.billRow}>
              <Text style={[styles.billLabel, { color: theme.subtext }]}>Rider Tip</Text>
              <Text style={[styles.billPrice, { color: theme.text }]}>${riderTip.toFixed(2)}</Text>
            </View>
          )}

          <View style={[styles.divider, { backgroundColor: theme.divider }]} />

          <View style={[styles.billRow, { marginTop: 4 }]}>
            <Text style={[styles.billLabelBold, { color: theme.text }]}>To Pay</Text>
            <Text style={[styles.billPriceBold, { color: theme.primary }]}>${grandTotal.toFixed(2)}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Pay and Place Order CTA Button */}
      <View style={[styles.footer, { borderTopColor: theme.divider, backgroundColor: theme.card }]}>
        <View style={styles.footerTextContainer}>
          <Text style={[styles.footerGrandLabel, { color: theme.subtext }]}>PAYING VIA {paymentMethod.toUpperCase()}</Text>
          <Text style={[styles.footerGrandPrice, { color: theme.text }]}>${grandTotal.toFixed(2)}</Text>
        </View>
        
        <TouchableOpacity
          onPress={handlePlaceOrder}
          style={[styles.payButton, { backgroundColor: theme.primary, shadowColor: theme.primary }]}
          activeOpacity={0.95}
        >
          <Text style={styles.payButtonText}>Place Order</Text>
          <Ionicons name="shield-checkmark" size={16} color="#FFFFFF" style={{ marginLeft: 6 }} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  backCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '800',
  },
  headerSpacer: {
    width: 38,
  },
  scrollContent: {
    paddingBottom: 110,
  },
  card: {
    borderRadius: 18,
    borderWidth: 1.2,
    marginHorizontal: 16,
    padding: 16,
    marginTop: 14,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.01,
    shadowRadius: 5,
    elevation: 1,
  },
  cardHeaderTitle: {
    fontSize: 14,
    fontWeight: '800',
  },
  addressText: {
    fontSize: 14,
    fontWeight: '700',
    marginTop: 10,
  },
  addressSubText: {
    fontSize: 12,
    marginTop: 4,
    lineHeight: 16,
  },
  summaryItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
  },
  summaryItemText: {
    fontSize: 13,
    fontWeight: '600',
  },
  summaryItemPrice: {
    fontSize: 13,
    fontWeight: '700',
  },
  paymentMethodRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1.2,
    borderColor: '#EFEFEF',
    padding: 12,
    marginBottom: 8,
  },
  paymentMethodActive: {
    borderWidth: 1.2,
  },
  paymentText: {
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 10,
  },
  billRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  billLabel: {
    fontSize: 13,
    fontWeight: '500',
  },
  billPrice: {
    fontSize: 13,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    marginVertical: 12,
  },
  billLabelBold: {
    fontSize: 15,
    fontWeight: '800',
  },
  billPriceBold: {
    fontSize: 18,
    fontWeight: '800',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    paddingBottom: Platform.OS === 'ios' ? 24 : 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerTextContainer: {
    justifyContent: 'center',
  },
  footerGrandLabel: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  footerGrandPrice: {
    fontSize: 18,
    fontWeight: '800',
    marginTop: 2,
  },
  payButton: {
    borderRadius: 30,
    paddingVertical: 15,
    paddingHorizontal: 28,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  payButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  // Confirmed Screen styles
  confirmedContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  celebrationContent: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    flex: 1,
  },
  successCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#24963F',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 6,
  },
  successTitle: {
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
  },
  successSubtitle: {
    fontSize: 13,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 18,
  },
  successCard: {
    width: width - 48,
    borderRadius: 20,
    borderWidth: 1,
    padding: 18,
    marginTop: 24,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 6,
    elevation: 2,
  },
  successCardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  successCardLabel: {
    fontSize: 12,
    fontWeight: '500',
  },
  successCardValue: {
    fontSize: 13,
    fontWeight: '700',
  },
  successCardFooter: {
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
  },
  dispatchView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 36,
  },
  scooterEmoji: {
    fontSize: 32,
  },
  dispatchText: {
    fontSize: 13,
    fontWeight: '700',
    marginLeft: 10,
  },
  successFooter: {
    width: width - 48,
    paddingBottom: Platform.OS === 'ios' ? 24 : 16,
  },
});

export default OrdersScreen;
