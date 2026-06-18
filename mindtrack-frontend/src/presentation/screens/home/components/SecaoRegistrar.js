import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Colors, FontSize, Spacing } from '../../../../shared/theme';

export function SecaoRegistrar() {
  return (
    <View style={estilos.secaoHeader}>
      <View style={estilos.secaoLinha} />
      <View>
        <Text style={estilos.secao} accessibilityRole="header">
          Registrar hoje
        </Text>
        <Text style={estilos.secaoDica}>Escolha uma categoria abaixo</Text>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  secaoHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  secaoLinha: {
    width: 4,
    height: 36,
    borderRadius: 2,
    backgroundColor: Colors.primary,
    marginTop: 2,
  },
  secao: { fontSize: FontSize.lg, fontWeight: '800', color: Colors.text },
  secaoDica: { fontSize: FontSize.sm, color: Colors.textMuted, marginTop: 4, lineHeight: 20 },
});
