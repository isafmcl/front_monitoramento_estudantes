import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { BorderRadius, Colors, FontSize, Shadow, Spacing } from '../../../../shared/theme';
import { formatarDataHora } from '../utils/formatarDataHora';

export function ItemAlerta({ alerta, marcando, onPress }) {
  const tipoRotulo = alerta.tipo === 'burnout' ? 'Burnout' : 'Alerta';

  return (
    <TouchableOpacity
      style={[estilos.item, !alerta.lido && estilos.itemNaoLido]}
      onPress={onPress}
      disabled={marcando || alerta.lido}
      activeOpacity={0.85}
      accessibilityRole="button"
      accessibilityLabel={`${tipoRotulo}: ${alerta.titulo}. ${alerta.mensagem}. ${alerta.lido ? 'Lido' : 'Toque para marcar como lido'}`}
    >
      <View style={estilos.itemConteudo}>
        <View style={[estilos.tipoTag, alerta.tipo === 'burnout' && estilos.tipoTagBurnout]}>
          <Text style={[estilos.tipoTagTexto, alerta.tipo === 'burnout' && estilos.tipoTagTextoBurnout]}>
            {tipoRotulo}
          </Text>
        </View>
        <View style={estilos.itemTopo}>
          <Text style={estilos.itemTitulo}>{alerta.titulo}</Text>
          {!alerta.lido ? <View style={estilos.bolinha} /> : null}
        </View>
        <Text style={estilos.itemMensagem}>{alerta.mensagem}</Text>
        <Text style={estilos.itemData}>{formatarDataHora(alerta.criado_em)}</Text>
      </View>
      {marcando ? (
        <ActivityIndicator color={Colors.primary} size="small" />
      ) : !alerta.lido ? (
        <Text style={estilos.itemAcao}>Lido</Text>
      ) : null}
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.sm,
  },
  itemNaoLido: {
    borderColor: Colors.primaryLight,
    backgroundColor: Colors.primarySoft,
  },
  tipoTag: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.surfaceMuted,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.sm,
  },
  tipoTagBurnout: { backgroundColor: Colors.warningSoft },
  tipoTagTexto: {
    fontSize: FontSize.xs,
    fontWeight: '800',
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  tipoTagTextoBurnout: { color: Colors.warning },
  itemConteudo: { flex: 1 },
  itemTopo: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  itemTitulo: { fontSize: FontSize.sm, fontWeight: '800', color: Colors.text, flex: 1 },
  bolinha: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.primary },
  itemMensagem: { fontSize: FontSize.sm, color: Colors.textMuted, marginTop: 4, lineHeight: 20 },
  itemData: { fontSize: FontSize.xs, color: Colors.textMuted, marginTop: 6, fontWeight: '600' },
  itemAcao: {
    fontSize: FontSize.xs,
    fontWeight: '800',
    color: Colors.primary,
    marginLeft: Spacing.sm,
  },
});
