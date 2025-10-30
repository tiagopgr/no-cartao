import React, { useState } from 'react';
import { StyleSheet, Platform, ScrollView, ActivityIndicator, Alert } from 'react-native';
import { Button, Container, Checkbox } from '@/components';
import { EmailInput } from '@/components/EmailInput';
import { PasswordInput } from '@/components/PasswordInput';
import { Screen } from '@/components/Screen';
import { Text } from '@/components/Text';
import { Link } from 'expo-router';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import { getHumanReadableErrorMessage } from '@/utils/authErrors';

export default function SigninScreen() {
  const { theme } = useTheme();
  const { signInWithEmail } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleSignIn = async () => {
    setLoading(true);
    const { error } = await signInWithEmail(email, password, rememberMe);
    if (error) {
      Alert.alert('Erro', getHumanReadableErrorMessage(error.message));
    }
    setLoading(false);
  };

  const styles = StyleSheet.create({
    link: {
      marginTop: theme.spacing.md,
    },
    title: {
      marginBottom: theme.spacing.lg,
    },
  });

  return (
    <Screen>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', alignItems: 'center' }}
        style={{ flex: 1 }}
      >
        <Container gap="md" style={{ width: '100%', alignItems: 'center' }}>
          <Text fontSize={theme.typography.fontSizes.h3} fontWeight="bold" style={styles.title}>
            Login
          </Text>

          <EmailInput value={email} onChangeText={setEmail} />
          <PasswordInput value={password} onChangeText={setPassword} />

          <Checkbox label="Continuar conectado" value={rememberMe} onValueChange={setRememberMe} />

          {loading ? (
            <ActivityIndicator size="large" color={theme.colors.primary} />
          ) : (
            <Button title="Entrar" onPress={handleSignIn} />
          )}

          <Link href="/(auth)/signup" style={styles.link}>
            <Text fontSize={theme.typography.fontSizes.body}>Criar conta</Text>
          </Link>
        </Container>
      </ScrollView>
    </Screen>
  );
}
