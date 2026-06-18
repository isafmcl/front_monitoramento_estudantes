import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { BorderRadius, Colors, FontSize, Shadow, Spacing } from '../../shared/theme';

export function OpcaoCard({
  titulo,
  descricao = null,
  selecionado,
  onPress,
  acessibilidadeLabel,
  acessibilidadeDica = 'Toque para selecionar esta opção',
  corDestaque = Colors.primary,
  indicador = null,
}) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityLabel={acessibilidadeLabel || titulo}
      accessibilityHint={acessibilidadeDica}
      accessibilityState={{ selected: selecionado, checked: selecionado }}
      onPress={onPress}
      style={({ pressed }) => [
        estilos.card,
        selecionado && {
          borderColor: corDestaque,
          backgroundColor: `${corDestaque}10`,
          ...Shadow.sm,
        },
        pressed && estilos.cardPressionado,
        Platform.OS === 'web' && estilos.cardWeb,
        Platform.OS === 'web' && selecionado && estilos.cardWebSelecionado,
      ]}
    >
      {selecionado ? (
        <View style={[estilos.faixa, { backgroundColor: corDestaque }]} />
      ) : null}
      {indicador ? (
        <View
          style={[
            estilos.indicador,
            selecionado && { backgroundColor: corDestaque, borderColor: corDestaque },
          ]}
        >
          <Text style={[estilos.indicadorTexto, selecionado && estilos.indicadorTextoSelecionado]}>
            {indicador}
          </Text>
        </View>
      ) : null}
      <View style={estilos.textos}>
        <Text style={[estilos.titulo, selecionado && { color: corDestaque }]}>{titulo}</Text>
        {descricao ? <Text style={estilos.descricao}>{descricao}</Text> : null}
      </View>
      <View
        style={[estilos.radio, selecionado && { borderColor: corDestaque }]}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        {selecionado ? <View style={[estilos.radioPreenchido, { backgroundColor: corDestaque }]} /> : null}
      </View>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    paddingLeft: Spacing.md + 4,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    borderWidth: 1.5,
    borderColor: Colors.border,
    marginBottom: Spacing.sm,
    minHeight: 56,
    overflow: 'hidden',
    position: 'relative',
  },
  faixa: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
  },
  cardPressionado: { opacity: 0.92 },
  cardWeb: { cursor: 'pointer' },
  cardWebSelecionado: {
    boxShadow: `0 0 0 2px ${Colors.focusRing}`,
  },
  indicador: {
    width: 34,
    height: 34,
    borderRadius: BorderRadius.sm,
    backgroundColor: Colors.surfaceMuted,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  indicadorTexto: {
    fontSize: FontSize.xs,
    fontWeight: '800',
    color: Colors.textMuted,
  },
  indicadorTextoSelecionado: { color: Colors.textInverse },
  textos: { flex: 1 },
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
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: Spacing.sm,
  },
  radioPreenchido: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
});
