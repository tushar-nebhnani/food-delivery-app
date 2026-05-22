import { StyleSheet, View } from "react-native";

import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";

import HomeScreen from "./src/screens/HomeScreen";
import { ThemeProvider } from "./src/context/ThemeContext";

import RootNavigator from "./src/navigations/RootNavigation";

export default function App() {
  return (
    <View style={styles.container}>
      <SafeAreaProvider>
        <ThemeProvider>
          <HomeScreen />
          <RootNavigator />
        </ThemeProvider>
      </SafeAreaProvider>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
