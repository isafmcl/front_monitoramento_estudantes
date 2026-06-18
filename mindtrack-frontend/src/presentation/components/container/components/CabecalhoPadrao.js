import React from 'react';
import { Text, View } from 'react-native';

import { estilos } from '../estilos';

export function CabecalhoPadrao({ titulo, subtitulo }) {
  return (
    <View style={estilos.cabecalho} accessibilityRole="header">
      <View style={estilos.cabecalhoLinha} />
      <Text style={estilos.titulo}>{titulo}</Text>
      {subtitulo ? <Text style={estilos.subtitulo}>{subtitulo}</Text> : null}
    </View>
  );
}
