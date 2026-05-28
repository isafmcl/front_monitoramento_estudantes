// Sistema de design MindTrack — visual moderno e acolhedor.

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
  textMuted: '#64748B',
  textInverse: '#FFFFFF',
  border: '#E2E8F0',
  borderFocus: '#818CF8',
  success: '#10B981',
  successSoft: '#D1FAE5',
  warning: '#F59E0B',
  warningSoft: '#FEF3C7',
  danger: '#EF4444',
  dangerSoft: '#FEE2E2',
  critical: '#DC2626',
  selected: '#4F46E5',
  unselected: '#E2E8F0',
  gradientStart: '#4F46E5',
  gradientMid: '#6366F1',
  gradientEnd: '#06B6D4',
};

export const CoresEstresse = {
  baixo: Colors.success,
  moderado: Colors.warning,
  elevado: '#F97316',
  critico: Colors.danger,
  indefinido: Colors.textMuted,
};

export const CoresAtalho = {
  humor: { bg: '#FEF9C3', icon: '#EAB308', border: '#FDE047' },
  sono: { bg: '#EDE9FE', icon: '#7C3AED', border: '#C4B5FD' },
  academica: { bg: '#DBEAFE', icon: '#2563EB', border: '#93C5FD' },
  alimentacao: { bg: '#DCFCE7', icon: '#16A34A', border: '#86EFAC' },
  fisica: { bg: '#FFEDD5', icon: '#EA580C', border: '#FDBA74' },
  social: { bg: '#FCE7F3', icon: '#DB2777', border: '#F9A8D4' },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const FontSize = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 22,
  xxl: 28,
  display: 40,
};

export const BorderRadius = {
  sm: 10,
  md: 16,
  lg: 22,
  xl: 28,
  pill: 999,
};

export const Shadow = {
  sm: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    boxShadow: '0 2px 8px rgba(15, 23, 42, 0.06)',
  },
  md: {
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 6,
    boxShadow: '0 8px 24px rgba(79, 70, 229, 0.14)',
  },
  lg: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.1,
    shadowRadius: 32,
    elevation: 10,
    boxShadow: '0 16px 40px rgba(15, 23, 42, 0.12)',
  },
};
