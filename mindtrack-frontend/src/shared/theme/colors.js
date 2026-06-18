export const Colors = {
  primary: '#4F46E5',
  primaryDark: '#3730A3',
  primaryLight: '#818CF8',
  primarySoft: '#EEF2FF',
  accent: '#06B6D4',
  accentSoft: '#ECFEFF',
  background: '#FFFFFF',
  backgroundAlt: '#F8FAFC',
  surface: '#FFFFFF',
  surfaceMuted: '#F1F5F9',
  text: '#0F172A',
  textMuted: '#475569',
  textInverse: '#FFFFFF',
  border: '#E2E8F0',
  borderFocus: '#4F46E5',
  success: '#059669',
  successSoft: '#ECFDF5',
  warning: '#D97706',
  warningSoft: '#FFFBEB',
  danger: '#DC2626',
  dangerSoft: '#FEF2F2',
  critical: '#B91C1C',
  selected: '#4F46E5',
  unselected: '#E2E8F0',
  focusRing: 'rgba(79, 70, 229, 0.35)',
  gradientStart: '#4F46E5',
  gradientMid: '#6366F1',
  gradientEnd: '#06B6D4',
};

export const Gradients = {
  hero: [Colors.gradientStart, Colors.gradientMid, Colors.gradientEnd],
  botao: [Colors.gradientStart, '#5B52E8', Colors.gradientEnd],
  suave: ['#EEF2FF', '#F8FAFC', '#ECFEFF'],
  card: ['#FFFFFF', '#FAFBFF'],
};

export const CoresEstresse = {
  baixo: '#43a047',
  moderado: '#fb8c00',
  elevado: '#ff5722',
  critico: '#e53935',
  indefinido: Colors.textMuted,
};

export const RotuloNivelEstresse = {
  baixo: 'Baixo',
  moderado: 'Moderado',
  elevado: 'Elevado',
  critico: 'Crítico',
  indefinido: 'Indefinido',
};

export const CoresAtalho = {
  humor: { accent: '#4F46E5', sigla: 'Hu', bg: '#EEF2FF', border: '#C7D2FE' },
  sono: { accent: '#6366F1', sigla: 'Sn', bg: '#EDE9FE', border: '#C4B5FD' },
  academica: { accent: '#2563EB', sigla: 'Es', bg: '#DBEAFE', border: '#93C5FD' },
  alimentacao: { accent: '#059669', sigla: 'Al', bg: '#DCFCE7', border: '#86EFAC' },
  fisica: { accent: '#EA580C', sigla: 'Ex', bg: '#FFEDD5', border: '#FDBA74' },
  social: { accent: '#DB2777', sigla: 'Sc', bg: '#FCE7F3', border: '#F9A8D4' },
};

export const CoresDica = {
  estresse: { accent: '#EA580C', bg: '#FFF7ED' },
  apoio: { accent: '#7C3AED', bg: '#F5F3FF' },
  sono: { accent: '#6366F1', bg: '#EEF2FF' },
  exercicio: { accent: '#059669', bg: '#ECFDF5' },
  registro: { accent: '#2563EB', bg: '#EFF6FF' },
  positivo: { accent: '#059669', bg: '#ECFDF5' },
};
