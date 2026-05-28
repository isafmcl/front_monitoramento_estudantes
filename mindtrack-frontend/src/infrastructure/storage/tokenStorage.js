// Wrapper sobre AsyncStorage — abstrai a persistência do token.
// Única classe que conhece AsyncStorage; services e screens usam essa API.

import AsyncStorage from '@react-native-async-storage/async-storage';

import { STORAGE_KEYS } from '../../shared/constants';

export const tokenStorage = {
  async obter() {
    try {
      return await AsyncStorage.getItem(STORAGE_KEYS.TOKEN);
    } catch {
      return null;
    }
  },

  async salvar(token) {
    await AsyncStorage.setItem(STORAGE_KEYS.TOKEN, token);
  },

  async remover() {
    await AsyncStorage.removeItem(STORAGE_KEYS.TOKEN);
    await AsyncStorage.removeItem(STORAGE_KEYS.USUARIO);
  },
};

export const usuarioStorage = {
  async obter() {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEYS.USUARIO);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  async salvar(usuario) {
    await AsyncStorage.setItem(STORAGE_KEYS.USUARIO, JSON.stringify(usuario));
  },
};
