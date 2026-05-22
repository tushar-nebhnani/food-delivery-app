import React, { createContext, useContext, useState, useEffect } from 'react';
import { useColorScheme } from 'react-native';

export interface Theme {
  dark: boolean;
  background: string;
  card: string;
  text: string;
  subtext: string;
  border: string;
  primary: string;
  primaryLight: string;
  surface: string;
  inputBg: string;
  divider: string;
  success: string;
  warning: string;
  shadow: string;
}

export const lightTheme: Theme = {
  dark: false,
  background: '#FFFFFF',
  card: '#FFFFFF',
  text: '#1C1C1C',
  subtext: '#696969',
  border: '#EFEFEF',
  primary: '#E23744',
  primaryLight: 'rgba(226, 55, 68, 0.08)',
  surface: '#F8F9FA',
  inputBg: '#F8F9FA',
  divider: '#F1F3F5',
  success: '#24963F',
  warning: '#FF9F00',
  shadow: '#1C1C1C',
};

export const darkTheme: Theme = {
  dark: true,
  background: '#121212',
  card: '#1E1E1E',
  text: '#F5F5F5',
  subtext: '#A0A0A0',
  border: '#2C2C2C',
  primary: '#E23744',
  primaryLight: 'rgba(226, 55, 68, 0.2)',
  surface: '#1A1A1A',
  inputBg: '#2C2C2C',
  divider: '#2C2C2C',
  success: '#2EAE4F',
  warning: '#FFB020',
  shadow: '#000000',
};

interface ThemeContextType {
  theme: Theme;
  isDark: boolean;
  toggleTheme: () => void;
  setThemeMode: (mode: 'light' | 'dark') => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [isDark, setIsDark] = useState(systemColorScheme === 'dark');

  useEffect(() => {
    setIsDark(systemColorScheme === 'dark');
  }, [systemColorScheme]);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const setThemeMode = (mode: 'light' | 'dark') => {
    setIsDark(mode === 'dark');
  };

  const theme = isDark ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ theme, isDark, toggleTheme, setThemeMode }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
