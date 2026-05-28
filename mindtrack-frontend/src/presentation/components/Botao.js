import React from 'react';
import { ActivityIndicator, Platform, Pressable, StyleSheet, Text } from 'react-native';

import { BorderRadius, Colors, FontSize, Shadow, Spacing } from '../../shared/theme';

export function Botao({
  titulo,
  onPress,
  carregando = false,
  desabilitado = false,
  variante = 'primario',
}) {
  const desativado = desabilitado || carregando;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: desativado, busy: carregando }}
      onPress={onPress}
      disabled={desativado}
      style={({ pressed }) => [
        estilos.botao,
        variante === 'secundario' && estilos.secundario,
        variante === 'ghost' && estilos.ghost,
        variante === 'primario' && !desativado && Shadow.sm,
        desativado && estilos.desabilitado,
        pressed && !desativado && estilos.pressionado,
        Platform.OS === 'web' && !desativado && estilos.botaoWeb,
      ]}
    >
      {carregando ? (
        <ActivityIndicator
          color={
            variante === 'primario' ? Colors.textInverse : Colors.primary
          }
        />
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
      )}
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  botao: {
    height: 54,
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
  },
  secundario: {
    backgroundColor: Colors.primarySoft,
    borderWidth: 0,
  },
  ghost: {
    backgroundColor: 'transparent',
    height: 48,
  },
  pressionado: {
    opacity: 0.88,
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
