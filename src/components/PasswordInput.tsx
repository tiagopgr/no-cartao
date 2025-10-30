import React, { useState } from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Input } from './Input';
import { Feather } from '@expo/vector-icons';
import { useTheme } from '@/context/ThemeContext';
import { ThemeContextType } from '@/context/ThemeContext';

export const PasswordInput = props => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const { theme } = useTheme();

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  return (
    <View style={getStyles(theme).inputContainer}>
      <Input placeholder="Senha" {...props} secureTextEntry={!isPasswordVisible} />
      <TouchableOpacity onPress={togglePasswordVisibility} style={getStyles(theme).iconContainer}>
        <Feather
          name={isPasswordVisible ? 'eye-off' : 'eye'}
          size={theme.typography.fontSizes.h6}
          color={theme.colors.text_secondary}
        />
      </TouchableOpacity>
    </View>
  );
};

const getStyles = (theme: ThemeContextType['theme']) =>
  StyleSheet.create({
    iconContainer: {
      bottom: 0,
      justifyContent: 'center',
      position: 'absolute',
      right: theme.spacing.md,
      top: 0,
    },
    inputContainer: {
      position: 'relative',
      width: '100%',
    },
  });
