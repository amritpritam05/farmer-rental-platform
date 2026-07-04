/**
 * screens/HomeScreen.js
 * ------------------------------------------------------------------
 * Simple authenticated landing screen — proves the token works (data
 * shown here came from GET /api/auth/me) and gives a working logout
 * button. Later phases replace this with the real Home Screen
 * (search, categories, machine listings, etc).
 * ------------------------------------------------------------------
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import PrimaryButton from '../components/PrimaryButton';
import colors from '../theme/colors';
import { useAuth } from '../context/AuthContext';

export default function HomeScreen() {
  const { user, logout } = useAuth();

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.greeting}>Welcome, {user?.name} 👋</Text>
        <Text style={styles.roleBadge}>{user?.role}</Text>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Email</Text>
          <Text style={styles.infoValue}>{user?.email}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Phone</Text>
          <Text style={styles.infoValue}>{user?.phone}</Text>
        </View>

        <PrimaryButton title="Log Out" onPress={logout} style={styles.logoutButton} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 24, justifyContent: 'center' },
  card: { backgroundColor: colors.surface, borderRadius: 16, padding: 24 },
  greeting: { fontSize: 22, fontWeight: '700', color: colors.text, marginBottom: 6 },
  roleBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primaryLight,
    color: colors.white,
    fontSize: 12,
    fontWeight: '700',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 20,
    overflow: 'hidden',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  infoLabel: { color: colors.textMuted, fontSize: 14 },
  infoValue: { color: colors.text, fontSize: 14, fontWeight: '600' },
  logoutButton: { marginTop: 28, backgroundColor: colors.error },
});
