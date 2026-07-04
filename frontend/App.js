/**
 * App.js
 * ------------------------------------------------------------------
 * Root component. Wraps the whole app in AuthProvider so every
 * screen can access auth state via useAuth(), then renders the
 * navigator that decides Login/Register vs Home based on that state.
 * ------------------------------------------------------------------
 */

import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from './src/context/AuthContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <AuthProvider>
      <StatusBar style="dark" />
      <AppNavigator />
    </AuthProvider>
  );
}
