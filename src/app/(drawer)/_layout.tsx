import { Drawer } from 'expo-router/drawer';
import { Screen, Text, Button } from '@/components';
import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { useAuth } from '@/context/AuthContext';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '@/context/ThemeContext';

function CustomDrawerContent(props: any) {
  const { user, signOut } = useAuth();
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    logoutButtonContainer: {
      padding: theme.spacing.md,
      borderTopWidth: 1,
      borderTopColor: theme.colors.border,
    },
    userInfoContainer: {
      padding: theme.spacing.md,
      alignItems: 'center',
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
      marginBottom: theme.spacing.md,
    },
    userImage: {
      width: 80,
      height: 80,
      borderRadius: 40,
      backgroundColor: theme.colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: theme.spacing.sm,
    },
    userImageText: {
      color: theme.colors.surface,
      fontSize: theme.typography.fontSizes.lg,
      fontWeight: 'bold',
    },
    userName: {
      fontSize: theme.typography.fontSizes.md,
      fontWeight: 'bold',
      color: theme.colors.text_primary,
    },
  });

  return (
    <DrawerContentScrollView {...props}>
      <View style={styles.userInfoContainer}>
        <View style={styles.userImage}>
          <Text style={styles.userImageText}>
            {user?.email ? user.email.charAt(0).toUpperCase() : 'U'}
          </Text>
        </View>
        <Text style={styles.userName}>{user?.email || 'Usuário'}</Text>
      </View>
      <DrawerItemList {...props} />
      <View style={styles.logoutButtonContainer}>
        <Button title="Sair" onPress={signOut} />
      </View>
    </DrawerContentScrollView>
  );
}

export default function DrawerLayout() {
  const { theme } = useTheme();

  return (
    <Drawer
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        drawerStyle: {
          backgroundColor: theme.colors.surface,
        },
        drawerActiveTintColor: theme.colors.primary,
        drawerInactiveTintColor: theme.colors.text_secondary,
        headerStyle: {
          backgroundColor: theme.colors.surface,
        },
        headerTintColor: theme.colors.text_primary,
        drawerItemStyle: {
          borderRadius: 0, // Remove rounded corners
        },
      }}
    >
      <Drawer.Screen name="dashboard" options={{ title: 'Dashboard' }} />
      <Drawer.Screen name="cards" options={{ title: 'Cards' }} />
      <Drawer.Screen name="purchases" options={{ title: 'Purchases' }} />
      <Drawer.Screen name="profile" options={{ title: 'Profile' }} />
    </Drawer>
  );
}