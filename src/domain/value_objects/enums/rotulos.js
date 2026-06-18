import {
  NivelAtividadeFisica,
  NivelHumor,
  QualidadeAlimentacao,
  QualidadeInteracaoSocial,
  QualidadeSono,
} from './constants';

export const RotuloHumor = {
  [NivelHumor.MUITO_RUIM]: 'Muito Ruim',
  [NivelHumor.RUIM]: 'Ruim',
  [NivelHumor.REGULAR]: 'Regular',
  [NivelHumor.BOM]: 'Bom',
  [NivelHumor.MUITO_BOM]: 'Muito Bom',
};

export const DescricaoHumor = {
  [NivelHumor.MUITO_RUIM]: 'Dificuldade forte para lidar com o dia',
  [NivelHumor.RUIM]: 'Dia pesado, com desânimo ou irritação',
  [NivelHumor.REGULAR]: 'Neutro — nem muito bom nem ruim',
  [NivelHumor.BOM]: 'Dia positivo na maior parte do tempo',
  [NivelHumor.MUITO_BOM]: 'Me senti muito bem e animado',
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
