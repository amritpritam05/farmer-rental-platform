/**
 * navigation/AppNavigator.js
 * ------------------------------------------------------------------
 * The root navigator. Watches `user` from AuthContext and decides
 * which stack to render:
 *   - user === null       -> AuthStack (Login/Register)
 *   - user is set         -> MainStack (Home, etc.)
 * This is THE standard React Navigation pattern for auth flows —
 * screens never call navigation.navigate('Home') after login; they
 * just call login()/register(), and this component reacts to the
 * resulting state change automatically.
 * ------------------------------------------------------------------
 */

import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useAuth } from '../context/AuthContext';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import HomeScreen from '../screens/HomeScreen';
import colors from '../theme/colors';

const Stack = createNativeStackNavigator();

function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
    </Stack.Navigator>
  );
}

function MainStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={HomeScreen} />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    // Shown briefly on app launch while we check AsyncStorage for an
    // existing token — prevents a flash of the Login screen for
    // already-logged-in users.
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return <NavigationContainer>{user ? <MainStack /> : <AuthStack />}</NavigationContainer>;
}

const styles = StyleSheet.create({
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background },
});
