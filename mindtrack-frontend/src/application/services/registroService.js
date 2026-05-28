// RegistroService (DAS §4.3 registro.app).
// Cada método cobre uma User Story de registro diário.

import { api, extrairMensagemErro } from '../../infrastructure/api/client';
import { ENDPOINTS } from '../../shared/constants';
import { hoje } from '../../shared/utils/dates';

/** Helper genérico para POSTar um registro */
async function postar(endpoint, payload, mensagemFallback) {
  try {
    const { data } = await api.post(endpoint, payload);
    return data;
  } catch (error) {
    throw new Error(extrairMensagemErro(error, mensagemFallback));
  }
}

export const registroService = {
  // US03 — Humor diário
  async registrarHumor({ nivel, observacao = null, data = hoje() }) {
    return postar(
      ENDPOINTS.REGISTROS.HUMOR,
      { data, nivel, observacao },
      'Falha ao registrar humor.'
    );
  },

  // US05 — Sono
  async registrarSono({ horasDormidas, qualidade, houveInterrupcoes = false, data = hoje() }) {
    return postar(
      ENDPOINTS.REGISTROS.SONO,
      {
        data,
        horas_dormidas: horasDormidas,
        qualidade,
        houve_interrupcoes: houveInterrupcoes,
      },
      'Falha ao registrar sono.'
    );
  },

  // US04 — Atividade Acadêmica (várias por dia OK)
  async registrarAtividadeAcademica({ descricao, tempoMinutos, data = hoje() }) {
    return postar(
      ENDPOINTS.REGISTROS.ATIVIDADES_ACADEMICAS,
      { data, descricao, tempo_minutos: tempoMinutos },
      'Falha ao registrar atividade acadêmica.'
    );
  },

  async removerAtividadeAcademica(id) {
    try {
      await api.delete(`${ENDPOINTS.REGISTROS.ATIVIDADES_ACADEMICAS}/${id}`);
    } catch (error) {
      throw new Error(extrairMensagemErro(error, 'Falha ao remover atividade.'));
    }
  },

  // US06 — Alimentação
  async registrarAlimentacao({ qualidade, data = hoje() }) {
    return postar(
      ENDPOINTS.REGISTROS.ALIMENTACAO,
      { data, qualidade },
      'Falha ao registrar alimentação.'
    );
  },

  // US07 — Atividade Física
  async registrarAtividadeFisica({ nivel, data = hoje() }) {
    return postar(
      ENDPOINTS.REGISTROS.ATIVIDADE_FISICA,
      { data, nivel },
      'Falha ao registrar atividade física.'
    );
  },

  // US08 — Interação Social
  async registrarInteracaoSocial({ qualidade, teveInteracao = true, data = hoje() }) {
    return postar(
      ENDPOINTS.REGISTROS.INTERACAO_SOCIAL,
      { data, qualidade, teve_interacao: teveInteracao },
      'Falha ao registrar interação social.'
    );
  },
};
