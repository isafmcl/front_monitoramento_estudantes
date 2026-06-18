import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { BorderRadius, Colors, FontSize, Shadow } from '../../shared/theme';

/** Ícone tipográfico — sem emojis, com cor de categoria. */
export function IconeCategoria({ sigla, cor = Colors.primary, tamanho = 'md' }) {
  const grande = tamanho === 'lg';
  return (
    <View
      style={[
        estilos.wrap,
        grande && estilos.wrapLg,
        { backgroundColor: cor, borderColor: cor },
        Shadow.sm,
      ]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      aria-hidden
    >
      <Text style={[estilos.sigla, grande && estilos.siglaLg]}>{sigla}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  wrap: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.sm,
    borderWidth: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wrapLg: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
  },
  sigla: {
    fontSize: FontSize.xs,
    fontWeight: '800',
    letterSpacing: 0.4,
    color: Colors.textInverse,
  },
  siglaLg: {
    fontSize: FontSize.sm,
  },
});
