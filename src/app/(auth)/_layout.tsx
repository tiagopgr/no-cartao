import { Stack } from 'expo-router';
import { Screen } from '@/components/Screen';

export default function AuthLayout() {
  return (
    <Screen>
      <Stack>
        <Stack.Screen name="signin" options={{ headerShown: false }} />
        <Stack.Screen name="signup" options={{ headerShown: false }} />
      </Stack>
    </Screen>
  );
}
