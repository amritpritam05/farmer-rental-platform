/**
 * screens/RegisterScreen.js
 * ------------------------------------------------------------------
 * Full registration form matching the backend's required fields:
 * name, email, phone, password, role. Client-side validation mirrors
 * the backend's express-validator rules so users get instant feedback
 * instead of a round-trip error for something checkable locally.
 * ------------------------------------------------------------------
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import InputField from '../components/InputField';
import PrimaryButton from '../components/PrimaryButton';
import colors from '../theme/colors';
import { useAuth } from '../context/AuthContext';

const ROLES = ['Farmer', 'Owner'];

export default function RegisterScreen({ navigation }) {
  const { register } = useAuth();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    role: 'Farmer',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  const updateField = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Name must be at least 2 characters';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email address';
    if (!/^[6-9]\d{9}$/.test(form.phone)) next.phone = 'Enter a valid 10-digit phone number';
    if (form.password.length < 8) next.password = 'Password must be at least 8 characters';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleRegister = async () => {
    setServerError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      await register({
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim(),
        password: form.password,
        role: form.role,
      });
      // AuthContext sets `user`, and the root navigator swaps to the
      // authenticated stack automatically — no manual navigation here.
    } catch (error) {
      // Prefer the first field-specific validation error from the
      // backend if present, otherwise fall back to the general message.
      const backendErrors = error.response?.data?.errors;
      const message =
        backendErrors?.[0]?.message || error.response?.data?.message || 'Registration failed. Please try again.';
      setServerError(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Join as a Farmer or Equipment Owner</Text>

        {serverError ? <Text style={styles.serverError}>{serverError}</Text> : null}

        <InputField
          label="Full Name"
          placeholder="Amrit Pritam"
          value={form.name}
          onChangeText={(v) => updateField('name', v)}
          error={errors.name}
        />

        <InputField
          label="Email"
          placeholder="you@example.com"
          autoCapitalize="none"
          keyboardType="email-address"
          value={form.email}
          onChangeText={(v) => updateField('email', v)}
          error={errors.email}
        />

        <InputField
          label="Phone Number"
          placeholder="9876543210"
          keyboardType="phone-pad"
          maxLength={10}
          value={form.phone}
          onChangeText={(v) => updateField('phone', v)}
          error={errors.phone}
        />

        <InputField
          label="Password"
          placeholder="At least 8 characters"
          secureTextEntry
          value={form.password}
          onChangeText={(v) => updateField('password', v)}
          error={errors.password}
        />

        <Text style={styles.label}>I am a</Text>
        <View style={styles.roleRow}>
          {ROLES.map((role) => {
            const active = form.role === role;
            return (
              <TouchableOpacity
                key={role}
                style={[styles.roleChip, active && styles.roleChipActive]}
                onPress={() => updateField('role', role)}
              >
                <Text style={[styles.roleChipText, active && styles.roleChipTextActive]}>{role}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <PrimaryButton
          title="Create Account"
          onPress={handleRegister}
          loading={submitting}
          style={styles.button}
        />

        <TouchableOpacity onPress={() => navigation.navigate('Login')} style={styles.linkWrap}>
          <Text style={styles.linkText}>
            Already have an account? <Text style={styles.linkBold}>Log in</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  container: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  title: { fontSize: 28, fontWeight: '700', color: colors.text, marginBottom: 6 },
  subtitle: { fontSize: 14, color: colors.textMuted, marginBottom: 24 },
  serverError: {
    color: colors.error,
    backgroundColor: '#FDECEA',
    padding: 10,
    borderRadius: 8,
    marginBottom: 16,
    fontSize: 13,
  },
  label: { fontSize: 14, fontWeight: '600', color: colors.text, marginBottom: 8 },
  roleRow: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  roleChip: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: colors.surface,
  },
  roleChipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  roleChipText: { color: colors.text, fontWeight: '600' },
  roleChipTextActive: { color: colors.white },
  button: { marginTop: 4 },
  linkWrap: { marginTop: 20, alignItems: 'center' },
  linkText: { color: colors.textMuted, fontSize: 14 },
  linkBold: { color: colors.primary, fontWeight: '700' },
});
