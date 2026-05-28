// Garante flex:1 em cada tela (necessário no navegador com React Navigation).

import React from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { Colors } from '../../shared/theme';

export function envolverTela(Componente) {
  function TelaComScaffold(props) {
    return (
      <View style={estilos.scaffold}>
        <Componente {...props} />
      </View>
    );
  }
  TelaComScaffold.displayName = `Tela(${Componente.displayName || Componente.name || 'Anonima'})`;
  return TelaComScaffold;
}

const estilos = StyleSheet.create({
  scaffold: {
    flex: 1,
    backgroundColor: Colors.background,
    ...(Platform.OS === 'web' ? { minHeight: 0, height: '100%' } : {}),
  },
});
