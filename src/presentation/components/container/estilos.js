import { Platform, StyleSheet } from 'react-native';

import { BorderRadius, Colors, FontSize, Shadow, Spacing } from '../../../shared/theme';

export const estilos = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.backgroundAlt,
    ...(Platform.OS === 'web' ? { minHeight: 0, height: '100%' } : {}),
  },
  flex: { flex: 1, minHeight: 0 },
  scrollFlex: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    padding: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  scrollContentHero: {
    padding: 0,
    paddingBottom: Spacing.xxl,
  },
  cabecalho: {
    marginBottom: Spacing.lg,
  },
  cabecalhoLinha: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.primary,
    marginBottom: Spacing.sm,
  },
  titulo: {
    fontSize: FontSize.xxl,
    fontWeight: '800',
    color: Colors.text,
    letterSpacing: -0.5,
  },
  subtitulo: {
    fontSize: FontSize.md,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
    lineHeight: 22,
  },
  heroWrap: {
    marginBottom: Spacing.lg,
    borderBottomLeftRadius: BorderRadius.xl,
    borderBottomRightRadius: BorderRadius.xl,
    overflow: 'hidden',
    ...Shadow.md,
  },
  hero: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xl,
    position: 'relative',
    overflow: 'hidden',
  },
  heroDecor1: {
    position: 'absolute',
    top: -30,
    right: -20,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  heroDecor2: {
    position: 'absolute',
    bottom: -40,
    left: -30,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  heroTitulo: {
    fontSize: FontSize.xl,
    fontWeight: '800',
    color: Colors.textInverse,
    letterSpacing: -0.3,
  },
  heroSubtitulo: {
    fontSize: FontSize.sm,
    color: 'rgba(255,255,255,0.9)',
    marginTop: Spacing.xs,
    lineHeight: 20,
  },
  conteudoHero: {
    paddingHorizontal: Spacing.lg,
  },
});
