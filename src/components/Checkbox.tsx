import React from 'react';
import { TouchableOpacity, View, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Text } from './Text';
import { useTheme } from '@/context/ThemeContext';

interface CheckboxProps {
  label: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
}

export const Checkbox: React.FC<CheckboxProps> = ({ label, value, onValueChange }) => {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    label: {
      marginLeft: theme.spacing.sm,
    },
  });

  return (
    <TouchableOpacity onPress={() => onValueChange(!value)} style={styles.container}>
      <MaterialCommunityIcons
        name={value ? 'checkbox-marked' : 'checkbox-blank-outline'}
        size={24}
        color={theme.colors.primary}
      />
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
};
