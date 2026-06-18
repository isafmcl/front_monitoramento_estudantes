import { StyleSheet } from 'react-native';

import { BorderRadius, Colors, FontSize, Shadow, Spacing } from '../../../shared/theme';
import { ALTURA_GRAFICO } from './constants';

export const estilos = StyleSheet.create({
  container: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.sm,
  },
  titulo: {
    fontSize: FontSize.sm,
    fontWeight: '800',
    color: Colors.text,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: Spacing.md,
  },
  graficoArea: {
    position: 'relative',
    minHeight: ALTURA_GRAFICO + 48,
  },
  linhaReferencia: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: ALTURA_GRAFICO * (1 - 70 / 100) + 20,
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 1,
  },
  linhaLabel: {
    fontSize: 10,
    color: Colors.danger,
    fontWeight: '700',
    width: 20,
  },
  linhaTracejada: {
    flex: 1,
    height: 1,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: 'rgba(229, 57, 53, 0.35)',
  },
  barras: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingTop: 20,
    gap: 4,
  },
  coluna: {
    flex: 1,
    alignItems: 'center',
    minWidth: 28,
  },
  valorTopo: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.textMuted,
    marginBottom: 4,
  },
  barraWrap: {
    height: ALTURA_GRAFICO,
    justifyContent: 'flex-end',
    width: '100%',
    alignItems: 'center',
  },
  barra: {
    width: '75%',
    maxWidth: 32,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    minHeight: 4,
  },
  rotulo: {
    fontSize: 9,
    color: Colors.textMuted,
    marginTop: 6,
    fontWeight: '600',
  },
  legenda: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginTop: Spacing.md,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  legendaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  legendaPonto: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendaTexto: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    textTransform: 'capitalize',
  },
  vazio: {
    padding: Spacing.lg,
    alignItems: 'center',
    backgroundColor: Colors.surfaceMuted,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.lg,
  },
  vazioTexto: {
    color: Colors.textMuted,
    fontSize: FontSize.sm,
  },
});
