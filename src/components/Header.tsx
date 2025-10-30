import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from './Text';
import { useTheme } from '@/context/ThemeContext';
import { ThemeContextType } from '@/context/ThemeContext';

interface HeaderProps {
  title: string;
}

export const Header: React.FC<HeaderProps> = ({ title }) => {
  const { theme } = useTheme();

  return (
    <View style={getStyles(theme).header}>
      <Text fontSize={theme.typography.fontSizes.h5} fontWeight="bold" color="#FFFFFF">
        {title}
      </Text>
    </View>
  );
};

const getStyles = (theme: ThemeContextType['theme']) =>
  StyleSheet.create({
    header: {
      alignItems: 'center',
      backgroundColor: theme.colors.primary,
      justifyContent: 'center',
      paddingHorizontal: theme.spacing.lg,
      paddingVertical: theme.spacing.md,
    },
  });
