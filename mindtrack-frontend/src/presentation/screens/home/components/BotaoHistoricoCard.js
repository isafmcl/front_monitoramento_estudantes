import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { BorderRadius, Colors, FontSize, Gradients, Shadow, Spacing } from '../../../../shared/theme';

export function BotaoHistoricoCard({ onPress }) {
  return (
    <TouchableOpacity
      style={estilos.botaoHistorico}
      accessibilityRole="button"
      accessibilityLabel="Ver histórico completo de scores"
      accessibilityHint="Abre gráfico e lista dos últimos dias"
      onPress={onPress}
    >
      <LinearGradient
        colors={Gradients.botao}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={estilos.botaoHistoricoIcone}
      >
        <Text style={estilos.botaoHistoricoSigla}>Hi</Text>
      </LinearGradient>
      <View style={estilos.botaoHistoricoTextos}>
        <Text style={estilos.botaoHistoricoTitulo}>Histórico de scores</Text>
        <Text style={estilos.botaoHistoricoSub}>Gráfico e evolução dos últimos dias</Text>
      </View>
      <Text style={estilos.botaoHistoricoSeta} accessibilityElementsHidden>
        ›
      </Text>
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  botaoHistorico: {
    marginTop: Spacing.md,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.surface,
    borderWidth: 1.5,
    borderColor: '#C7D2FE',
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 76,
    ...Shadow.md,
  },
  botaoHistoricoIcone: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  botaoHistoricoSigla: { fontSize: FontSize.sm, fontWeight: '800', color: Colors.textInverse },
  botaoHistoricoTextos: { flex: 1 },
  botaoHistoricoTitulo: { fontSize: FontSize.md, fontWeight: '700', color: Colors.text },
  botaoHistoricoSub: { fontSize: FontSize.sm, color: Colors.textMuted, marginTop: 2, lineHeight: 18 },
  botaoHistoricoSeta: { fontSize: 24, color: Colors.primary, fontWeight: '300' },
});
