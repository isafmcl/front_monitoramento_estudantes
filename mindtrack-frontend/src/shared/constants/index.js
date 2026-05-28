// Constantes da aplicação.

export const ENDPOINTS = {
  AUTH: {
    REGISTER: '/api/auth/register',
    LOGIN: '/api/auth/login',
    ME: '/api/auth/me',
  },
  REGISTROS: {
    HUMOR: '/api/registros/humor',
    SONO: '/api/registros/sono',
    ATIVIDADES_ACADEMICAS: '/api/registros/atividades-academicas',
    ALIMENTACAO: '/api/registros/alimentacao',
    ATIVIDADE_FISICA: '/api/registros/atividade-fisica',
    INTERACAO_SOCIAL: '/api/registros/interacao-social',
  },
  ESTRESSE: {
    SCORE: '/api/estresse/score',
    HISTORICO: '/api/estresse/historico',
  },
  ALERTAS: {
    LISTAR: '/api/alertas/',
    MARCAR_LIDO: (id) => `/api/alertas/${id}/lido`,
  },
};

export const STORAGE_KEYS = {
  TOKEN: '@mindtrack:token',
  USUARIO: '@mindtrack:usuario',
};
