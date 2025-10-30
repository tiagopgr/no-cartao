import { Screen, Text, Container } from '@/components';
import { useTheme } from '@/context/ThemeContext';
import { StyleSheet } from 'react-native';

export default function ProfileScreen() {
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
          Profile
        </Text>
        <Text>Gerencie seu perfil aqui!</Text>
      </Container>
    </Screen>
  );
}