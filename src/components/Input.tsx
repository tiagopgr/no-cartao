import React, { useState } from 'react';
import { TextInput, StyleSheet, TextInputProps, View, TouchableOpacity } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { Feather } from '@expo/vector-icons';
import { ThemeContextType } from '@/context/ThemeContext';

interface CustomInputProps extends TextInputProps {
  placeholder?: string;
}

export const Input: React.FC<CustomInputProps> = ({ style, placeholder, ...props }) => {
  const { theme } = useTheme();
  const [isFocused, setIsFocused] = useState(false);
  const [value, setValue] = useState(props.value || '');

  const handleFocus = () => setIsFocused(true);
  const handleBlur = () => setIsFocused(false);
  const handleChangeText = (text: string) => {
    setValue(text);
    if (props.onChangeText) {
      props.onChangeText(text);
    }
  };
  const handleClear = () => {
    setValue('');
    if (props.onChangeText) {
      props.onChangeText('');
    }
  };

  return (
    <View style={[getStyles(theme, isFocused).container, style]}>
      <TextInput
        style={getStyles(theme, isFocused).input}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onChangeText={handleChangeText}
        value={value}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.text_secondary}
        {...props}
      />
      {value.length > 0 && (
        <TouchableOpacity onPress={handleClear} style={getStyles(theme, isFocused).clearButton}>
          <Feather
            name="x-circle"
            size={theme.typography.fontSizes.h6}
            color={theme.colors.text_secondary}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

const getStyles = (theme: ThemeContextType['theme'], isFocused: boolean) =>
  StyleSheet.create({
    clearButton: {
      padding: theme.spacing.sm,
    },
    container: {
      alignItems: 'center',
      borderColor: isFocused ? theme.colors.primary : theme.colors.border,
      borderRadius: theme.radius.md,
      borderWidth: 1,
      flexDirection: 'row',
      width: '100%',
    },
    input: {
      color: theme.colors.text_primary,
      flex: 1,
      fontSize: theme.typography.fontSizes.body,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
    },
  });
