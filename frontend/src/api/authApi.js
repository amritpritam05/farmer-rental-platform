/**
 * api/authApi.js
 * ------------------------------------------------------------------
 * All auth-related HTTP calls in one place. Screens call these
 * functions instead of using axios directly — keeps screens focused
 * on UI, and means the API surface has one file to review/change.
 * ------------------------------------------------------------------
 */

import axiosInstance from './axiosInstance';

export const authApi = {
  register: (payload) => axiosInstance.post('/auth/register', payload),
  login: (payload) => axiosInstance.post('/auth/login', payload),
  getMe: () => axiosInstance.get('/auth/me'),
  logout: () => axiosInstance.post('/auth/logout'),
};
