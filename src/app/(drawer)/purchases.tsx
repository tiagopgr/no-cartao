import { Screen, Text, Container } from '@/components';
import { useTheme } from '@/context/ThemeContext';
import { StyleSheet } from 'react-native';

export default function PurchasesScreen() {
  const { theme } = useTheme();
  const styles = StyleSheet.create({
    title: {
      marginBottom: theme.spacing.md,
    },
  });

  return (
    <Screen>
      <Container gap="md" style={{ alignItems: 'center' }}>
        <Text fontSize={theme.typography.fontSizes.h3} fontWeight="bold" style={styles.title}>
          Purchases
        </Text>
        <Text>Visualize suas compras aqui!</Text>
      </Container>
    </Screen>
  );
}