// AuthService (DAS §4.3 auth.app).
// Encapsula casos de uso de autenticação. UI nunca chama api diretamente.

import { api, extrairMensagemErro } from '../../infrastructure/api/client';
import { tokenStorage, usuarioStorage } from '../../infrastructure/storage/tokenStorage';
import { ENDPOINTS } from '../../shared/constants';

export const authService = {
  async cadastrar({ nome, email, senha }) {
    try {
      const { data } = await api.post(ENDPOINTS.AUTH.REGISTER, { nome, email, senha });
      return data;
    } catch (error) {
      throw new Error(extrairMensagemErro(error, 'Falha ao cadastrar.'));
    }
  },

  async login({ email, senha }) {
    try {
      const { data } = await api.post(ENDPOINTS.AUTH.LOGIN, { email, senha });
      await tokenStorage.salvar(data.access_token);
      const usuario = await this.obterPerfil();
      await usuarioStorage.salvar(usuario);
      return usuario;
    } catch (error) {
      throw new Error(extrairMensagemErro(error, 'Email ou senha incorretos.'));
    }
  },

  async obterPerfil() {
    const { data } = await api.get(ENDPOINTS.AUTH.ME);
    return data;
  },

  async logout() {
    await tokenStorage.remover();
  },

  async sessaoAtiva() {
    const token = await tokenStorage.obter();
    if (!token) return null;
    try {
      const usuario = await this.obterPerfil();
      await usuarioStorage.salvar(usuario);
      return usuario;
    } catch {
      await tokenStorage.remover();
      return null;
    }
  },
};
