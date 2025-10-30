import React from 'react';
import { Modal, View, StyleSheet } from 'react-native';
import { Text } from './Text';
import { Button } from './Button';
import { useTheme } from '@/context/ThemeContext';
import { ThemeContextType } from '@/context/ThemeContext';

interface ModalAlertProps {
  isVisible: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel?: () => void;
  confirmText?: string;
  cancelText?: string;
}

export const ModalAlert: React.FC<ModalAlertProps> = ({
  isVisible,
  title,
  message,
  onConfirm,
  onCancel,
  confirmText = 'OK',
  cancelText = 'Cancel',
}) => {
  const { theme } = useTheme();

  return (
    <Modal
      transparent={true}
      animationType="fade"
      visible={isVisible}
      onRequestClose={onCancel || onConfirm}
    >
      <View style={getStyles(theme).modalContainer}>
        <View style={getStyles(theme).modalContent}>
          <Text fontSize={theme.typography.fontSizes.h5} fontWeight="bold">
            {title}
          </Text>
          <Text fontSize={theme.typography.fontSizes.body} style={getStyles(theme).messageText}>
            {message}
          </Text>
          <View style={getStyles(theme).buttonContainer}>
            {onCancel && (
              <Button
                title={cancelText}
                onPress={onCancel}
                style={getStyles(theme).buttonSpacing}
              />
            )}
            <Button
              title={confirmText}
              onPress={onConfirm}
              style={getStyles(theme).buttonSpacing}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const getStyles = (theme: ThemeContextType['theme']) =>
  StyleSheet.create({
    buttonContainer: {
      flexDirection: 'row',
      marginTop: theme.spacing.lg,
    },
    buttonSpacing: {
      flex: 1,
      marginHorizontal: theme.spacing.xs,
    },
    messageText: {
      color: theme.colors.text_secondary,
      marginTop: theme.spacing.sm,
      textAlign: 'center',
    },
    modalContainer: {
      alignItems: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      flex: 1,
      justifyContent: 'center',
    },
    modalContent: {
      alignItems: 'center',
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.md,
      padding: theme.spacing.lg,
      width: '80%',
    },
  });
