// Geração local de dicas com base no score do dia (API não expõe /dicas).

const DICAS_ESTRESSE = [
  {
    tipo: 'estresse',
    titulo: 'Faça uma pausa',
    texto: 'Seu nível de estresse está elevado. Reserve alguns minutos para respirar ou alongar.',
  },
  {
    tipo: 'apoio',
    titulo: 'Busque apoio',
    texto: 'Conversar com alguém de confiança pode ajudar a aliviar a tensão do dia.',
  },
];

const DICA_SONO = {
  tipo: 'sono',
  titulo: 'Cuide do sono',
  texto: 'Seu sono impactou o score. Tente manter horários regulares e evitar telas antes de dormir.',
};

const DICA_EXERCICIO = {
  tipo: 'exercicio',
  titulo: 'Movimente-se',
  texto: 'Uma caminhada curta ou alongamento pode melhorar seu humor e reduzir o estresse.',
};

const DICA_REGISTROS = {
  tipo: 'registro',
  titulo: 'Complete seus registros',
  texto: 'Registre mais atividades hoje para um score mais preciso e acompanhamento melhor.',
};

const DICA_POSITIVA = {
  tipo: 'positivo',
  titulo: 'Continue assim',
  texto: 'Você está cuidando bem do seu bem-estar. Mantenha os registros diários.',
};

/**
 * @param {object | null} score Resposta de GET /api/estresse/score
 * @returns {Array<{ tipo: string, titulo: string, texto: string }>}
 */
export function gerarDicas(score) {
  if (!score) return [DICA_REGISTROS];

  const dicas = [];
  const nivel = score.nivel;
  const detalhes = score.detalhes ?? {};
  const pct = score.percentual_dados_registrados ?? 0;

  if (nivel === 'elevado' || nivel === 'critico') {
    dicas.push(...DICAS_ESTRESSE);
  }

  if (detalhes.sono?.sub_score > 50) {
    dicas.push(DICA_SONO);
  }

  if (detalhes.atividade_fisica?.sub_score > 50) {
    dicas.push(DICA_EXERCICIO);
  }

  if (pct < 50) {
    dicas.push(DICA_REGISTROS);
  }

  if (dicas.length === 0) {
    dicas.push(DICA_POSITIVA);
  }

  return dicas;
}
