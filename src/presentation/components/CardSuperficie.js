import React from 'react';
import { StyleSheet, View } from 'react-native';

import { BorderRadius, Colors, Shadow, Spacing } from '../../shared/theme';

export function CardSuperficie({ children, style, padding = Spacing.lg }) {
  return (
    <View style={[estilos.card, { padding }, style]}>
      {children}
    </View>
  );
}

const estilos = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.md,
  },
});
