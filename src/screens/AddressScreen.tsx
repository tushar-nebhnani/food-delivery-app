import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

interface AddressScreenProps {
  navigation?: {
    navigate: (screenName: string, params?: any) => void;
    goBack: () => void;
  };
  route?: any;
}

const AddressScreen: React.FC<AddressScreenProps> = ({ navigation }) => {
  const { theme, isDark } = useTheme();

  // Form states
  const [houseNo, setHouseNo] = useState('');
  const [building, setBuilding] = useState('');
  const [landmark, setLandmark] = useState('');
  const [addressType, setAddressType] = useState<'home' | 'work' | 'other'>('home');

  const handleSave = () => {
    if (houseNo.trim() === '' || building.trim() === '') {
      Alert.alert('Incomplete Form', 'Please enter at least your House Number and Building name.');
      return;
    }
    
    Alert.alert(
      'Address Saved',
      `Your address (${houseNo}, ${building}, ${addressType.toUpperCase()}) was successfully set.`,
      [{ text: 'OK', onPress: () => navigation?.goBack() }]
    );
  };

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
        <Text style={[styles.headerTitle, { color: theme.text }]}>Add Address</Text>
        <View style={styles.headerSpacer} />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Mock Map Illustration */}
          <View style={[styles.mapContainer, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <View style={styles.mapGridLine1} />
            <View style={styles.mapGridLine2} />
            <View style={[styles.mapPathCircle, { borderColor: theme.primary }]} />
            <View style={styles.mapPinContainer}>
              <Ionicons name="location" size={38} color={theme.primary} />
              <View style={[styles.mapPinShadow, { backgroundColor: theme.dark ? 'rgba(0,0,0,0.5)' : 'rgba(226, 55, 68, 0.2)' }]} />
            </View>
            <View style={[styles.mapFloatingTag, { backgroundColor: theme.card, shadowColor: theme.shadow }]}>
              <Text style={[styles.mapFloatingTagText, { color: theme.text }]}>📍 Gurgaon Sector 45</Text>
            </View>
          </View>

          {/* Form Header */}
          <View style={styles.formHeader}>
            <Text style={[styles.formTitle, { color: theme.text }]}>Address Details</Text>
            <Text style={[styles.formSubtitle, { color: theme.subtext }]}>Specify house details to help delivery executives reach you.</Text>
          </View>

          {/* Form Fields */}
          <View style={styles.formContainer}>
            <Text style={[styles.inputLabel, { color: theme.text }]}>HOUSE / FLAT / BLOCK NO.</Text>
            <TextInput
              placeholder="e.g. Flat 402, Block A"
              placeholderTextColor={theme.dark ? '#808080' : '#A0A0A0'}
              value={houseNo}
              onChangeText={HouseNo => setHouseNo(HouseNo)}
              style={[styles.textInput, { backgroundColor: theme.inputBg, color: theme.text, borderColor: theme.border }]}
            />

            <Text style={[styles.inputLabel, { color: theme.text }]}>APARTMENT / ROAD / AREA</Text>
            <TextInput
              placeholder="e.g. Greenwood Apartments, DLF Phase 3"
              placeholderTextColor={theme.dark ? '#808080' : '#A0A0A0'}
              value={building}
              onChangeText={Building => setBuilding(Building)}
              style={[styles.textInput, { backgroundColor: theme.inputBg, color: theme.text, borderColor: theme.border }]}
            />

            <Text style={[styles.inputLabel, { color: theme.text }]}>LANDMARK (OPTIONAL)</Text>
            <TextInput
              placeholder="e.g. Near Metro Station Sector 45"
              placeholderTextColor={theme.dark ? '#808080' : '#A0A0A0'}
              value={landmark}
              onChangeText={Landmark => setLandmark(Landmark)}
              style={[styles.textInput, { backgroundColor: theme.inputBg, color: theme.text, borderColor: theme.border }]}
            />

            {/* Save Address As Tag Selector */}
            <Text style={[styles.inputLabel, { color: theme.text }]}>SAVE ADDRESS AS</Text>
            <View style={styles.tagSelectorContainer}>
              <TouchableOpacity
                onPress={() => setAddressType('home')}
                style={[
                  styles.tagButton,
                  { backgroundColor: theme.surface, borderColor: theme.border },
                  addressType === 'home' && [styles.tagButtonActive, { borderColor: theme.primary, backgroundColor: theme.primaryLight }],
                ]}
              >
                <Ionicons
                  name="home"
                  size={16}
                  color={addressType === 'home' ? theme.primary : theme.subtext}
                  style={{ marginRight: 6 }}
                />
                <Text style={[styles.tagText, { color: theme.subtext }, addressType === 'home' && { color: theme.primary, fontWeight: '700' }]}>
                  Home
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setAddressType('work')}
                style={[
                  styles.tagButton,
                  { backgroundColor: theme.surface, borderColor: theme.border },
                  addressType === 'work' && [styles.tagButtonActive, { borderColor: theme.primary, backgroundColor: theme.primaryLight }],
                ]}
              >
                <Ionicons
                  name="briefcase"
                  size={16}
                  color={addressType === 'work' ? theme.primary : theme.subtext}
                  style={{ marginRight: 6 }}
                />
                <Text style={[styles.tagText, { color: theme.subtext }, addressType === 'work' && { color: theme.primary, fontWeight: '700' }]}>
                  Work
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setAddressType('other')}
                style={[
                  styles.tagButton,
                  { backgroundColor: theme.surface, borderColor: theme.border },
                  addressType === 'other' && [styles.tagButtonActive, { borderColor: theme.primary, backgroundColor: theme.primaryLight }],
                ]}
              >
                <Ionicons
                  name="location"
                  size={16}
                  color={addressType === 'other' ? theme.primary : theme.subtext}
                  style={{ marginRight: 6 }}
                />
                <Text style={[styles.tagText, { color: theme.subtext }, addressType === 'other' && { color: theme.primary, fontWeight: '700' }]}>
                  Other
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Persistent Save Button */}
      <View style={[styles.footer, { borderTopColor: theme.divider, backgroundColor: theme.card }]}>
        <TouchableOpacity
          onPress={handleSave}
          style={[styles.saveButton, { backgroundColor: theme.primary, shadowColor: theme.primary }]}
          activeOpacity={0.9}
        >
          <Text style={styles.saveButtonText}>Save Address</Text>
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
    paddingBottom: 100,
  },
  mapContainer: {
    height: 180,
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 20,
    borderWidth: 1,
    overflow: 'hidden',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapGridLine1: {
    position: 'absolute',
    width: '100%',
    height: 2,
    backgroundColor: 'rgba(0,0,0,0.03)',
    top: '40%',
  },
  mapGridLine2: {
    position: 'absolute',
    height: '100%',
    width: 2,
    backgroundColor: 'rgba(0,0,0,0.03)',
    left: '50%',
  },
  mapPathCircle: {
    position: 'absolute',
    width: '60%',
    height: '60%',
    borderRadius: 100,
    borderWidth: 2.5,
    borderStyle: 'dashed',
    opacity: 0.1,
  },
  mapPinContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    bottom: 10,
  },
  mapPinShadow: {
    width: 16,
    height: 4,
    borderRadius: 2,
    marginTop: 2,
  },
  mapFloatingTag: {
    position: 'absolute',
    bottom: 12,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  mapFloatingTagText: {
    fontSize: 12,
    fontWeight: '700',
  },
  formHeader: {
    paddingHorizontal: 16,
    marginTop: 20,
    marginBottom: 8,
  },
  formTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  formSubtitle: {
    fontSize: 12,
    marginTop: 4,
  },
  formContainer: {
    paddingHorizontal: 16,
  },
  inputLabel: {
    fontSize: 10,
    fontWeight: '800',
    marginTop: 18,
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  textInput: {
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: Platform.OS === 'ios' ? 12 : 8,
    fontSize: 14,
    fontWeight: '500',
  },
  tagSelectorContainer: {
    flexDirection: 'row',
    marginTop: 4,
    marginBottom: 20,
  },
  tagButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1.5,
    marginRight: 8,
  },
  tagButtonActive: {
    borderWidth: 1.5,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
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
  },
  saveButton: {
    borderRadius: 30,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
});

export default AddressScreen;
