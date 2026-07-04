/**
 * api/axiosInstance.js
 * ------------------------------------------------------------------
 * One shared Axios instance for the whole app.
 *
 * - baseURL is set once here, not repeated in every API call.
 * - The request interceptor automatically attaches the JWT to every
 *   outgoing request, so individual screens never touch headers.
 * - The response interceptor catches a 401 globally (expired/invalid
 *   token) and clears local storage, so every screen doesn't need
 *   its own "if 401, log out" logic.
 *
 * IMPORTANT: replace BASE_URL below with your machine's LAN IP when
 * testing on a physical device — 'localhost' from a phone points to
 * the phone itself, not your computer. Find your IP with
 * `ipconfig` (Windows) or `ifconfig`/`ipconfig getifaddr en0` (Mac).
 * Example: http://192.168.1.42:5001/api
 * ------------------------------------------------------------------
 */

import axios from 'axios';
import { storage } from '../utils/storage';

const BASE_URL = 'http://localhost:5001/api'; // <-- update for device testing

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

axiosInstance.interceptors.request.use(
  async (config) => {
    const token = await storage.getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid — clear it so the app doesn't keep
      // retrying protected requests with a dead token.
      await storage.clear();
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
