import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { IconeCategoria } from '../../../components/IconeCategoria';
import { BorderRadius, Colors, FontSize, Shadow, Spacing } from '../../../../shared/theme';
import { ATALHOS_HOME } from '../constants/atalhos';

export function GradeAtalhos({ navigation, score }) {
  const detalhes = score?.detalhes ?? {};

  return (
    <View style={estilos.listaAtalhos} accessibilityRole="list">
      {ATALHOS_HOME.map((item) => {
        const registrado = Boolean(detalhes[item.chaveScore]);
        return (
          <TouchableOpacity
            key={item.id}
            accessibilityRole="button"
            accessibilityLabel={
              registrado
                ? `${item.titulo}, já registrado hoje`
                : `Registrar ${item.titulo}. ${item.dica}`
            }
            style={[
              estilos.atalho,
              {
                backgroundColor: registrado ? Colors.successSoft : item.cor.bg,
                borderColor: registrado ? '#6EE7B7' : item.cor.border,
              },
            ]}
            onPress={() => navigation.navigate(item.tela)}
            activeOpacity={0.85}
          >
            <View style={[estilos.atalhoFaixa, { backgroundColor: item.cor.accent }]} />
            <IconeCategoria sigla={item.cor.sigla} cor={item.cor.accent} />
            <View style={estilos.atalhoConteudo}>
              <Text style={estilos.atalhoTitulo}>{item.titulo}</Text>
              <Text style={estilos.atalhoDica}>
                {registrado ? 'Registrado hoje' : item.dica}
              </Text>
            </View>
            {registrado ? (
              <View style={estilos.atalhoStatus}>
                <Text style={estilos.atalhoStatusTexto}>Feito</Text>
              </View>
            ) : (
              <Text style={estilos.atalhoSeta} accessibilityElementsHidden>
                ›
              </Text>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const estilos = StyleSheet.create({
  listaAtalhos: { gap: Spacing.sm, marginBottom: Spacing.sm },
  atalho: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 76,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    paddingLeft: Spacing.md + 6,
    borderWidth: 1.5,
    overflow: 'hidden',
    position: 'relative',
    ...Shadow.sm,
  },
  atalhoFaixa: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 5 },
  atalhoConteudo: { flex: 1, marginLeft: Spacing.md },
  atalhoTitulo: { fontSize: FontSize.md, fontWeight: '700', color: Colors.text },
  atalhoDica: { fontSize: FontSize.sm, color: Colors.textMuted, marginTop: 2, lineHeight: 18 },
  atalhoStatus: {
    backgroundColor: Colors.success,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  atalhoStatusTexto: { color: Colors.textInverse, fontSize: FontSize.xs, fontWeight: '800' },
  atalhoSeta: { fontSize: 22, color: Colors.textMuted, fontWeight: '300' },
});
