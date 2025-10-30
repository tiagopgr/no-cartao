import React from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { ThemeContextType } from '@/context/ThemeContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

interface ScreenProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

export const Screen: React.FC<ScreenProps> = ({ children, style }) => {
  const { theme } = useTheme();

  const gradientColors = theme.name === 'light' ? [theme.colors.background, theme.colors.surface] : [theme.colors.background, theme.colors.surface];

  return (
    <LinearGradient colors={gradientColors} style={getStyles(theme).gradient}>
      <SafeAreaView style={[getStyles(theme).screen, style]}>{children}</SafeAreaView>
    </LinearGradient>
  );
};

const getStyles = (theme: ThemeContextType['theme']) =>
  StyleSheet.create({
    gradient: {
      flex: 1,
    },
    screen: {
      backgroundColor: 'transparent',
      flex: 1,
    },
  });
