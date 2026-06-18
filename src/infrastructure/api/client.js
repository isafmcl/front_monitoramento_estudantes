// Cliente HTTP centralizado (infraestrutura).
// Único ponto que conhece axios — services consomem este client.

import axios from 'axios';
import Constants from 'expo-constants';
import { Platform } from 'react-native';

import { API_URL_MOBILE, API_URL_WEB } from '../../shared/constants/apiConfig';
import { tokenStorage } from '../storage/tokenStorage';

function resolverBaseUrl() {
  // Web: mesma porta do Expo (8085 etc.) — Metro encaminha /api → 127.0.0.1:3000 (sem CORS)
  const url =
    Platform.OS === 'web'
      ? typeof window !== 'undefined'
        ? window.location.origin
        : process.env.EXPO_PUBLIC_API_URL || API_URL_WEB
      : Constants.expoConfig?.extra?.apiUrl ||
        process.env.EXPO_PUBLIC_API_URL_MOBILE ||
        API_URL_MOBILE;

  if (__DEV__) {
    console.log('[api] baseURL =', url, `(${Platform.OS})`);
  }
  return url;
}

export const api = axios.create({
  baseURL: resolverBaseUrl(),
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// Interceptor: anexa Bearer token a toda requisição autenticada
api.interceptors.request.use(async (config) => {
  const token = await tokenStorage.obter();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptor: 401 → limpar token (sessão expirada)
api.interceptors.response.use(
  (resp) => resp,
  async (error) => {
    if (error.response?.status === 401) {
      await tokenStorage.remover();
    }
    return Promise.reject(error);
  }
);

/**
 * Extrai mensagem amigável de erro do axios.
 */
export function extrairMensagemErro(error, fallback = 'Algo deu errado.') {
  if (error.response?.status === 409 && error.response?.data?.detail) {
    const detail = error.response.data.detail;
    if (typeof detail === 'string' && detail.includes('Já existe')) {
      return `${detail} Você só pode registrar uma vez por dia nesta categoria.`;
    }
  }
  if (error.response?.data?.detail) {
    const detail = error.response.data.detail;
    if (typeof detail === 'string') return detail;
    if (Array.isArray(detail)) {
      return detail.map((d) => d.msg || JSON.stringify(d)).join('; ');
    }
  }
  if (error.message === 'Network Error' || error.code === 'ERR_NETWORK') {
    const base = api.defaults.baseURL;
    if (Platform.OS === 'web') {
      return (
        `Não foi possível conectar à API (${base}/api). ` +
        'Confira se o backend está em http://127.0.0.1:3000 e reinicie o Expo (npm start).'
      );
    }
    return 'Não foi possível conectar ao servidor. Verifique sua conexão e se a API está ativa.';
  }
  return fallback;
}
