import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Text, View } from 'react-native';

import { Gradients } from '../../../../shared/theme';
import { estilos } from '../estilos';

export function CabecalhoHero({ titulo, subtitulo }) {
  return (
    <View style={estilos.heroWrap}>
      <LinearGradient
        colors={Gradients.hero}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={estilos.hero}
      >
        <View style={estilos.heroDecor1} />
        <View style={estilos.heroDecor2} />
        <Text style={estilos.heroTitulo} accessibilityRole="header">
          {titulo}
        </Text>
        {subtitulo ? <Text style={estilos.heroSubtitulo}>{subtitulo}</Text> : null}
      </LinearGradient>
    </View>
  );
}
