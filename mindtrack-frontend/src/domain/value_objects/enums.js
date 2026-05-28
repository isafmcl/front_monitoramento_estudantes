// Value Objects do domínio (DAS §4.3).
// Constantes imutáveis usadas em toda a aplicação.

export const NivelHumor = Object.freeze({
  MUITO_RUIM: 1,
  RUIM: 2,
  REGULAR: 3,
  BOM: 4,
  MUITO_BOM: 5,
});

export const QualidadeSono = Object.freeze({
  RUIM: 'ruim',
  REGULAR: 'regular',
  OTIMO: 'otimo',
});

export const QualidadeAlimentacao = Object.freeze({
  RUIM: 'ruim',
  REGULAR: 'regular',
  OTIMA: 'otima',
});

export const NivelAtividadeFisica = Object.freeze({
  NULA: 'nula',
  LEVE: 'leve',
  MODERADA: 'moderada',
  PESADA: 'pesada',
});

export const QualidadeInteracaoSocial = Object.freeze({
  NULA: 'nula',
  RUIM: 'ruim',
  NEUTRA: 'neutra',
  BOA: 'boa',
});

export const NivelEstresse = Object.freeze({
  BAIXO: 'baixo',
  MODERADO: 'moderado',
  ELEVADO: 'elevado',
  CRITICO: 'critico',
  INDEFINIDO: 'indefinido',
});

// Rótulos amigáveis para a UI (separação dos enums)
export const RotuloHumor = {
  [NivelHumor.MUITO_RUIM]: 'Muito Ruim',
  [NivelHumor.RUIM]: 'Ruim',
  [NivelHumor.REGULAR]: 'Regular',
  [NivelHumor.BOM]: 'Bom',
  [NivelHumor.MUITO_BOM]: 'Muito Bom',
};

export const EmojiHumor = {
  [NivelHumor.MUITO_RUIM]: '😢',
  [NivelHumor.RUIM]: '🙁',
  [NivelHumor.REGULAR]: '😐',
  [NivelHumor.BOM]: '🙂',
  [NivelHumor.MUITO_BOM]: '😄',
};

export const RotuloQualidadeSono = {
  [QualidadeSono.RUIM]: 'Ruim',
  [QualidadeSono.REGULAR]: 'Regular',
  [QualidadeSono.OTIMO]: 'Ótimo',
};

export const RotuloAlimentacao = {
  [QualidadeAlimentacao.RUIM]: 'Ruim',
  [QualidadeAlimentacao.REGULAR]: 'Regular',
  [QualidadeAlimentacao.OTIMA]: 'Ótima',
};

export const RotuloAtividadeFisica = {
  [NivelAtividadeFisica.NULA]: 'Nenhuma',
  [NivelAtividadeFisica.LEVE]: 'Leve',
  [NivelAtividadeFisica.MODERADA]: 'Moderada',
  [NivelAtividadeFisica.PESADA]: 'Pesada',
};

export const RotuloInteracaoSocial = {
  [QualidadeInteracaoSocial.NULA]: 'Sem interação',
  [QualidadeInteracaoSocial.RUIM]: 'Ruim',
  [QualidadeInteracaoSocial.NEUTRA]: 'Neutra',
  [QualidadeInteracaoSocial.BOA]: 'Boa',
};
