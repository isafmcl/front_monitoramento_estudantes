import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { ActivityIndicator, Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { BorderRadius, Colors, FontSize, Gradients, Shadow, Spacing } from '../../shared/theme';

export function Botao({
  titulo,
  onPress,
  carregando = false,
  desabilitado = false,
  variante = 'primario',
  acessibilidadeLabel = null,
  acessibilidadeDica = null,
}) {
  const desativado = desabilitado || carregando;
  const primario = variante === 'primario';

  const conteudo = carregando ? (
    <ActivityIndicator color={primario ? Colors.textInverse : Colors.primary} />
  ) : (
    <Text
      style={[
        estilos.texto,
        variante === 'secundario' && estilos.textoSecundario,
        variante === 'ghost' && estilos.textoGhost,
      ]}
    >
      {titulo}
    </Text>
  );

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={acessibilidadeLabel || titulo}
      accessibilityHint={acessibilidadeDica ?? undefined}
      accessibilityState={{ disabled: desativado, busy: carregando }}
      onPress={onPress}
      disabled={desativado}
      style={({ pressed }) => [
        estilos.wrapper,
        variante === 'ghost' && estilos.ghostWrap,
        desativado && estilos.desabilitado,
        pressed && !desativado && estilos.pressionado,
        Platform.OS === 'web' && !desativado && estilos.botaoWeb,
      ]}
    >
      {primario && !desativado ? (
        <LinearGradient
          colors={Gradients.botao}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[estilos.botao, Shadow.sm]}
        >
          {conteudo}
        </LinearGradient>
      ) : (
        <View
          style={[
            estilos.botao,
            variante === 'secundario' && estilos.secundario,
            variante === 'ghost' && estilos.ghost,
          ]}
        >
          {conteudo}
        </View>
      )}
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  wrapper: {
    borderRadius: BorderRadius.pill,
    overflow: 'hidden',
  },
  ghostWrap: {
    overflow: 'visible',
  },
  botao: {
    height: 54,
    borderRadius: BorderRadius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
    backgroundColor: Colors.primary,
  },
  secundario: {
    backgroundColor: Colors.primarySoft,
    borderWidth: 1.5,
    borderColor: '#C7D2FE',
  },
  ghost: {
    backgroundColor: 'transparent',
    height: 48,
  },
  pressionado: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  desabilitado: {
    opacity: 0.45,
    ...(Platform.OS === 'web' ? { cursor: 'not-allowed' } : {}),
  },
  botaoWeb: {
    cursor: 'pointer',
  },
  texto: {
    color: Colors.textInverse,
    fontSize: FontSize.md,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  textoSecundario: {
    color: Colors.primary,
  },
  textoGhost: {
    color: Colors.primary,
    fontWeight: '600',
  },
});
