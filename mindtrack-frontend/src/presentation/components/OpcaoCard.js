import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { BorderRadius, Colors, FontSize, Shadow, Spacing } from '../../shared/theme';

export function OpcaoCard({
  icone,
  titulo,
  descricao = null,
  selecionado,
  onPress,
  acessibilidadeLabel,
  corDestaque = Colors.primary,
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={acessibilidadeLabel || titulo}
      accessibilityState={{ selected: selecionado }}
      onPress={onPress}
      style={({ pressed }) => [
        estilos.card,
        selecionado && { borderColor: corDestaque, backgroundColor: Colors.primarySoft },
        selecionado && Shadow.sm,
        pressed && estilos.cardPressionado,
        Platform.OS === 'web' && estilos.cardWeb,
      ]}
    >
      {icone ? (
        <View
          style={[
            estilos.iconeWrap,
            selecionado && { backgroundColor: corDestaque },
          ]}
        >
          <Text style={estilos.icone}>{icone}</Text>
        </View>
      ) : null}
      <View style={estilos.textos}>
        <Text style={[estilos.titulo, selecionado && { color: corDestaque }]}>
          {titulo}
        </Text>
        {descricao ? (
          <Text style={estilos.descricao}>{descricao}</Text>
        ) : null}
      </View>
      {selecionado ? (
        <View style={[estilos.check, { backgroundColor: corDestaque }]}>
          <Text style={estilos.checkIcone}>✓</Text>
        </View>
      ) : null}
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    borderWidth: 2,
    borderColor: Colors.border,
    marginBottom: Spacing.sm,
  },
  cardPressionado: {
    opacity: 0.92,
    transform: [{ scale: 0.99 }],
  },
  cardWeb: {
    cursor: 'pointer',
  },
  iconeWrap: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.sm,
    backgroundColor: Colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  icone: {
    fontSize: 22,
  },
  textos: {
    flex: 1,
  },
  titulo: {
    fontSize: FontSize.md,
    fontWeight: '700',
    color: Colors.text,
  },
  descricao: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
    lineHeight: 20,
  },
  check: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: Spacing.sm,
  },
  checkIcone: {
    color: Colors.textInverse,
    fontSize: 13,
    fontWeight: '800',
  },
});
