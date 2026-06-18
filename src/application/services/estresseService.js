// EstresseService (DAS §4.3 estresse.app).
// US09, US13, US14.

import { api, extrairMensagemErro } from '../../infrastructure/api/client';
import { ENDPOINTS } from '../../shared/constants';
import { hoje } from '../../shared/utils/dates';

export const estresseService = {
  // US09 — score do dia
  async getScore(data = hoje()) {
    return estresseService.scoreDoDia(data);
  },

  async scoreDoDia(data = hoje()) {
    try {
      const resposta = await api.get(ENDPOINTS.ESTRESSE.SCORE, { params: { data } });
      return resposta.data;
    } catch (error) {
      throw new Error(extrairMensagemErro(error, 'Falha ao obter score.'));
    }
  },

  // US13 + US14 — histórico + alerta de burnout
  async getHistorico(dias = 7) {
    return estresseService.historico(dias);
  },

  async historico(dias = 7) {
    try {
      const resposta = await api.get(ENDPOINTS.ESTRESSE.HISTORICO, { params: { dias } });
      return resposta.data;
    } catch (error) {
      throw new Error(extrairMensagemErro(error, 'Falha ao obter histórico.'));
    }
  },
};
