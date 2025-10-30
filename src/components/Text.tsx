import React from 'react';
import { Text as RNText, TextStyle } from 'react-native';
import { useTheme } from '@/context/ThemeContext';

interface TextProps {
  children: React.ReactNode;
  color?: string;
  fontSize?: number;
  fontWeight?: 'normal' | 'bold' | '300' | '400' | '700';
  style?: TextStyle;
}

export const Text: React.FC<TextProps> = ({ children, color, fontSize, fontWeight, style }) => {
  const { theme } = useTheme();
  const textStyle: TextStyle = {
    color: color || theme.colors.text_primary,
    fontSize: fontSize || theme.typography.fontSizes.body,
    fontWeight: fontWeight || theme.typography.fontWeights.normal,
  };

  return <RNText style={[textStyle, style]}>{children}</RNText>;
};
