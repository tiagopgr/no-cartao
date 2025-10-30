import React from 'react';
import { Screen, Text, Button } from '@/components';
import { router } from 'expo-router';

export default function WelcomeScreen() {
  return (
    <Screen style={{ justifyContent: 'center', alignItems: 'center' }}>
      <Text fontSize={24} fontWeight="bold" style={{ marginBottom: 20 }}>
        Bem-vindo ao No Cartão!
      </Text>
      <Button title="Começar" onPress={() => router.replace('/(drawer)/dashboard')} />
    </Screen>
  );
}
