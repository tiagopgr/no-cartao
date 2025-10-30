import React from 'react';
import { View, StyleSheet, ViewProps } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { ThemeContextType } from '@/context/ThemeContext';

interface ContainerProps extends ViewProps {
  children: React.ReactNode;
  gap?: keyof ThemeContextType['theme']['spacing'];
}

export const Container: React.FC<ContainerProps> = ({ children, style, gap, ...props }) => {
  const { theme } = useTheme();

  const containerStyles = getStyles(theme, gap);

  return (
    <View style={[containerStyles.container, style]} {...props}>
      {children}
    </View>
  );
};

const getStyles = (theme: ThemeContextType['theme'], gap?: keyof ThemeContextType['theme']['spacing']) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: theme.spacing.md,
      ...(gap && { gap: theme.spacing[gap] }),
    },
  });
