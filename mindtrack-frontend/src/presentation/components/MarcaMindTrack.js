import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { BorderRadius, Colors, FontSize, Gradients, Shadow, Spacing } from '../../shared/theme';

export function MarcaMindTrack({ compacto = false }) {
  return (
    <View style={estilos.linha} accessibilityRole="header">
      <LinearGradient
        colors={Gradients.botao}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[estilos.monograma, compacto && estilos.monogramaCompacto]}
      >
        <Text style={[estilos.monogramaTexto, compacto && estilos.monogramaTextoCompacto]}>MT</Text>
      </LinearGradient>
      <View>
        <Text style={[estilos.nome, compacto && estilos.nomeCompacto]} accessibilityLabel="Mind Track">
          MindTrack
        </Text>
        {!compacto ? (
          <Text style={estilos.tagline}>Acompanhe seu bem-estar no dia a dia</Text>
        ) : null}
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  monograma: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.sm,
  },
  monogramaCompacto: { width: 44, height: 44 },
  monogramaTexto: {
    fontSize: FontSize.lg,
    fontWeight: '800',
    color: Colors.textInverse,
    letterSpacing: 1.2,
  },
  monogramaTextoCompacto: { fontSize: FontSize.sm },
  nome: {
    fontSize: FontSize.xxl,
    fontWeight: '800',
    color: Colors.text,
    letterSpacing: -0.5,
  },
  nomeCompacto: { fontSize: FontSize.lg },
  tagline: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
    marginTop: 2,
    lineHeight: 20,
  },
});
