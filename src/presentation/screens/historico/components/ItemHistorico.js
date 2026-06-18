import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import {
  BorderRadius,
  Colors,
  CoresEstresse,
  FontSize,
  RotuloNivelEstresse,
  Shadow,
  Spacing,
} from '../../../../shared/theme';
import { formatarDataBR } from '../../../../shared/utils/dates';

export function ItemHistorico({ item }) {
  const cor = CoresEstresse[item.nivel] || CoresEstresse.indefinido;
  const semDados = item.score === null || item.score === undefined;
  const rotuloNivel = RotuloNivelEstresse[item.nivel] || (semDados ? 'Sem dados' : item.nivel);

  return (
    <View
      style={estilos.item}
      accessibilityLabel={`${formatarDataBR(item.data)}. Score ${semDados ? 'sem dados' : item.score}. Nível ${rotuloNivel}`}
    >
      <View style={[estilos.itemScoreWrap, { borderColor: cor, backgroundColor: Colors.surfaceMuted }]}>
        <Text style={[estilos.itemScore, { color: cor }]}>
          {semDados ? '—' : item.score}
        </Text>
      </View>
      <View style={estilos.itemConteudo}>
        <Text style={estilos.itemData}>{formatarDataBR(item.data)}</Text>
        <View style={estilos.itemNivelRow}>
          <View style={[estilos.itemPonto, { backgroundColor: cor }]} />
          <Text style={[estilos.itemNivel, { color: cor }]}>{rotuloNivel}</Text>
        </View>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.sm,
  },
  itemScoreWrap: {
    width: 52,
    height: 52,
    borderRadius: BorderRadius.sm,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  itemScore: { fontSize: FontSize.lg, fontWeight: '800' },
  itemConteudo: { flex: 1 },
  itemData: { fontSize: FontSize.md, color: Colors.text, fontWeight: '700' },
  itemNivelRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4, gap: 6 },
  itemPonto: { width: 8, height: 8, borderRadius: 4 },
  itemNivel: { fontSize: FontSize.sm, fontWeight: '700', textTransform: 'capitalize' },
});
