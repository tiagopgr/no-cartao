import React from 'react';
import { TouchableOpacity, Text, StyleSheet, TouchableOpacityProps } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { ThemeContextType } from '@/context/ThemeContext';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
}

export const Button: React.FC<ButtonProps> = ({ title, style, ...props }) => {
  const { theme } = useTheme();

  return (
    <TouchableOpacity style={[getStyles(theme).button, style]} {...props}>
      <Text style={getStyles(theme).buttonText}>{title}</Text>
    </TouchableOpacity>
  );
};

const getStyles = (theme: ThemeContextType['theme']) =>
  StyleSheet.create({
    button: {
      alignItems: 'center',
      backgroundColor: theme.colors.primary,
      borderRadius: theme.radius.md,
      justifyContent: 'center',
      paddingHorizontal: theme.spacing.lg,
      paddingVertical: theme.spacing.md,
      width: '100%',
    },
    buttonText: {
      color: '#FFFFFF',
      fontSize: theme.typography.fontSizes.h6,
      fontWeight: theme.typography.fontWeights.bold,
    },
  });
