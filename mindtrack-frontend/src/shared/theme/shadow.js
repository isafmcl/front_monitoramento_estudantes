export const Shadow = {
  sm: {
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    boxShadow: '0 2px 10px rgba(79, 70, 229, 0.08)',
  },
  md: {
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 4,
    boxShadow: '0 6px 20px rgba(79, 70, 229, 0.12)',
  },
  lg: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.12,
    shadowRadius: 28,
    elevation: 8,
    boxShadow: '0 12px 32px rgba(15, 23, 42, 0.14)',
  },
  glow: (cor) => ({
    shadowColor: cor,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 6,
    boxShadow: `0 0 24px ${cor}40`,
  }),
};
