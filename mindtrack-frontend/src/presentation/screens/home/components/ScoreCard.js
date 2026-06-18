import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import {
  BorderRadius,
  Colors,
  CoresEstresse,
  FontSize,
  RotuloNivelEstresse,
  Shadow,
  Spacing,
} from '../../../../shared/theme';
import { formatarDataBR } from '../../../../shared/utils/dates';

export function ScoreCard({ score, carregando, dataHoje }) {
  if (carregando) {
    return (
      <View style={[estilos.scoreCard, estilos.scoreCardLoading]} accessibilityLabel="Carregando score">
        <ActivityIndicator color={Colors.primary} size="large" />
        <Text style={estilos.scoreLoadingTexto}>Calculando seu score…</Text>
      </View>
    );
  }

  if (!score) {
    return (
      <View style={estilos.scoreCard} accessibilityRole="alert">
        <Text style={estilos.scoreErro}>Não foi possível carregar o score.</Text>
      </View>
    );
  }

  const nivel = score.nivel ?? 'indefinido';
  const cor = CoresEstresse[nivel] || CoresEstresse.indefinido;
  const rotuloNivel = RotuloNivelEstresse[nivel] || 'Indefinido';
  const semDados = score.score === null || score.score === undefined;
  const pct = score.percentual_dados_registrados ?? 0;

  return (
    <View
      style={estilos.scoreCard}
      accessibilityLabel={
        semDados
          ? `Score de bem-estar de ${formatarDataBR(dataHoje)}. Sem dados ainda. Registre suas atividades.`
          : `Score de bem-estar ${score.score}, nível ${rotuloNivel}. ${pct}% das variáveis registradas hoje.`
      }
    >
      <View style={estilos.scoreHeader}>
        <Text style={estilos.scoreLabel}>Score de bem-estar</Text>
        <Text style={estilos.scoreData}>{formatarDataBR(dataHoje)}</Text>
      </View>

      <View style={estilos.scoreCentro}>
        <View style={[estilos.scoreAnelExterno, { borderColor: `${cor}30` }]}>
          <View style={[estilos.scoreCirculo, { borderColor: cor }, Shadow.glow(cor)]}>
            <Text style={[estilos.scoreNumero, { color: cor }]} accessibilityRole="text">
              {semDados ? '—' : score.score}
            </Text>
            <Text style={estilos.scoreDe100}>de 100</Text>
          </View>
        </View>
      </View>

      <View style={[estilos.nivelBadge, { borderColor: cor, backgroundColor: `${cor}12` }]}>
        <View style={[estilos.nivelPonto, { backgroundColor: cor }]} />
        <Text style={[estilos.scoreNivel, { color: cor }]}>
          {semDados ? 'Sem dados ainda' : rotuloNivel}
        </Text>
      </View>

      <View
        style={estilos.barraProgresso}
        accessibilityRole="progressbar"
        accessibilityValue={{ min: 0, max: 100, now: pct }}
        accessibilityLabel={`${pct}% das variáveis registradas`}
      >
        <View style={[estilos.barraPreenchida, { width: `${pct}%`, backgroundColor: cor }]} />
      </View>
      <Text style={estilos.scoreDados}>
        {semDados
          ? 'Registre suas atividades para calcular o score'
          : `${pct}% das variáveis registradas hoje`}
      </Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  scoreCard: {
    padding: Spacing.lg,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.md,
  },
  scoreCardLoading: { paddingVertical: Spacing.xxl, gap: Spacing.md },
  scoreLoadingTexto: { color: Colors.textMuted, fontSize: FontSize.sm },
  scoreHeader: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  scoreLabel: {
    fontSize: FontSize.sm,
    fontWeight: '700',
    color: Colors.text,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  scoreData: { fontSize: FontSize.xs, color: Colors.textMuted, fontWeight: '600' },
  scoreCentro: { marginVertical: Spacing.md },
  scoreAnelExterno: { padding: 6, borderRadius: 72, borderWidth: 2 },
  scoreCirculo: {
    width: 124,
    height: 124,
    borderRadius: 62,
    borderWidth: 4,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surface,
  },
  scoreNumero: { fontSize: FontSize.display, fontWeight: '800', letterSpacing: -1 },
  scoreDe100: { fontSize: FontSize.xs, color: Colors.textMuted, marginTop: 2 },
  nivelBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.pill,
    marginBottom: Spacing.md,
    gap: Spacing.sm,
    borderWidth: 1,
  },
  nivelPonto: { width: 8, height: 8, borderRadius: 4 },
  scoreNivel: { fontSize: FontSize.sm, fontWeight: '700' },
  barraProgresso: {
    width: '100%',
    height: 8,
    backgroundColor: Colors.surfaceMuted,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: Spacing.sm,
  },
  barraPreenchida: { height: '100%', borderRadius: 4 },
  scoreDados: { color: Colors.textMuted, fontSize: FontSize.sm, textAlign: 'center', lineHeight: 20 },
  scoreErro: { color: Colors.danger, fontWeight: '600' },
});
