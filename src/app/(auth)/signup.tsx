import React, { useState } from 'react';
import {
  StyleSheet,
  Platform,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { Button, Container } from '@/components';
import { EmailInput } from '@/components/EmailInput';
import { Input } from '@/components/Input';
import { PasswordInput } from '@/components/PasswordInput';
import { Screen } from '@/components/Screen';
import { Text } from '@/components/Text';
import { Link } from 'expo-router';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import { getHumanReadableErrorMessage } from '@/utils/authErrors';

export default function SignupScreen() {
  const { theme } = useTheme();
  const { signUpWithEmail } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    if (password !== confirmPassword) {
      Alert.alert('Erro', 'As senhas não coincidem.');
      return;
    }

    setLoading(true);
    const { error } = await signUpWithEmail(email, password);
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
            Cadastro
          </Text>

          <Input placeholder="Nome" value={name} onChangeText={setName} />
          <EmailInput value={email} onChangeText={setEmail} />
          <PasswordInput value={password} onChangeText={setPassword} />
          <PasswordInput placeholder="Confirmar senha" value={confirmPassword} onChangeText={setConfirmPassword} />

          {loading ? (
            <ActivityIndicator size="large" color={theme.colors.primary} />
          ) : (
            <Button title="Cadastrar" onPress={handleSignUp} />
          )}

          <Link href="/(auth)/signin" style={styles.link}>
            <Text fontSize={theme.typography.fontSizes.body}>Já tenho uma conta</Text>
          </Link>
        </Container>
      </ScrollView>
    </Screen>
  );
}
