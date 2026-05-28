import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { BorderRadius, Colors, FontSize, Spacing } from '../../shared/theme';

export function MarcaMindTrack({ compacto = false }) {
  return (
    <View style={estilos.linha}>
      <View style={[estilos.icone, compacto && estilos.iconeCompacto]}>
        <Text style={[estilos.emoji, compacto && estilos.emojiCompacto]}>🧠</Text>
      </View>
      <View>
        <Text style={[estilos.nome, compacto && estilos.nomeCompacto]}>MindTrack</Text>
        {!compacto ? (
          <Text style={estilos.tagline}>Seu bem-estar, um dia de cada vez</Text>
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
  icone: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconeCompacto: { width: 40, height: 40, borderRadius: BorderRadius.md },
  emoji: { fontSize: 28 },
  emojiCompacto: { fontSize: 22 },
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
  },
});
