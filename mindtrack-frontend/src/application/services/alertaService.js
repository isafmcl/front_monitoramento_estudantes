// AlertaService (DAS §4.3 notif.app).
// US14.

import { api, extrairMensagemErro } from '../../infrastructure/api/client';
import { ENDPOINTS } from '../../shared/constants';

export const alertaService = {
  async listarAlertas(apenasNaoLidos = false) {
    return alertaService.listar({ apenasNaoLidos });
  },

  async listar({ apenasNaoLidos = false } = {}) {
    try {
      const { data } = await api.get(ENDPOINTS.ALERTAS.LISTAR, {
        params: { apenas_nao_lidos: apenasNaoLidos },
      });
      return data;
    } catch (error) {
      throw new Error(extrairMensagemErro(error, 'Falha ao listar alertas.'));
    }
  },

  async marcarLido(id) {
    return alertaService.marcarComoLido(id);
  },

  async marcarComoLido(id) {
    try {
      await api.patch(ENDPOINTS.ALERTAS.MARCAR_LIDO(id));
    } catch (error) {
      throw new Error(extrairMensagemErro(error, 'Falha ao marcar como lido.'));
    }
  },
};
