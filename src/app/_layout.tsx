import { Slot, Redirect, useSegments } from 'expo-router';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { ThemeProvider, useTheme } from '@/context/ThemeContext';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';

function InitialLayout() {
  const { session, loading } = useAuth();
  const segments = useSegments();
  const { isDark } = useTheme();

  const inAuthGroup = segments[0] === '(auth)';

  if (loading) {
    return null; // Or a loading spinner
  }

  if (!session && !inAuthGroup) {
    return <Redirect href="/(auth)/signin" />;
  }

  if (session && inAuthGroup) {
    return <Redirect href="/(drawer)/dashboard" />;
  }

  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Slot />
    </>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <InitialLayout />
      </ThemeProvider>
    </AuthProvider>
  );
}
