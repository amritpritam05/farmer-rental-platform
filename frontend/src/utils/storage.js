/**
 * utils/storage.js
 * ------------------------------------------------------------------
 * Thin wrapper around AsyncStorage. Why not call AsyncStorage
 * directly everywhere?
 * - Centralizes the storage KEYS so they're never mistyped across files.
 * - If you ever swap AsyncStorage for expo-secure-store (recommended
 *   for tokens in a real production app, since AsyncStorage is NOT
 *   encrypted), you only change this one file.
 * ------------------------------------------------------------------
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  TOKEN: '@farmer_auth/token',
  USER: '@farmer_auth/user',
};

export const storage = {
  async saveToken(token) {
    await AsyncStorage.setItem(KEYS.TOKEN, token);
  },
  async getToken() {
    return AsyncStorage.getItem(KEYS.TOKEN);
  },
  async saveUser(user) {
    await AsyncStorage.setItem(KEYS.USER, JSON.stringify(user));
  },
  async getUser() {
    const raw = await AsyncStorage.getItem(KEYS.USER);
    return raw ? JSON.parse(raw) : null;
  },
  async clear() {
    await AsyncStorage.multiRemove([KEYS.TOKEN, KEYS.USER]);
  },
};
