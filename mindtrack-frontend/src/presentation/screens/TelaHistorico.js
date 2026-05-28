// TelaHistorico (US13, US16).

import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { useHistoricoScore } from '../../application/hooks/useScore';
import { ContainerTela } from '../components/ContainerTela';
import {
  BorderRadius,
  Colors,
  CoresEstresse,
  FontSize,
  Shadow,
  Spacing,
} from '../../shared/theme';
import { formatarDataBR } from '../../shared/utils/dates';

const FILTROS = [
  { dias: 7, rotulo: '7 dias' },
  { dias: 14, rotulo: '14 dias' },
  { dias: 30, rotulo: '30 dias' },
];

export function TelaHistorico() {
  const [dias, setDias] = useState(7);
  const { historico, carregando, erro, recarregar } = useHistoricoScore(dias);

  useFocusEffect(
    useCallback(() => {
      recarregar({ silencioso: true });
    }, [recarregar])
  );

  return (
    <ContainerTela
      titulo="Seu histórico"
      subtitulo="Veja como seu bem-estar evoluiu"
      hero
    >
      <View style={estilos.filtros}>
        {FILTROS.map((f) => (
          <TouchableOpacity
            key={f.dias}
            accessibilityRole="button"
            accessibilityState={{ selected: dias === f.dias }}
            style={[estilos.filtroChip, dias === f.dias && estilos.filtroChipSelecionado]}
            onPress={() => setDias(f.dias)}
          >
            <Text
              style={[
                estilos.filtroTexto,
                dias === f.dias && estilos.filtroTextoSelecionado,
              ]}
            >
              {f.rotulo}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {carregando ? (
        <View style={estilos.loaderWrap}>
          <ActivityIndicator color={Colors.primary} size="large" />
          <Text style={estilos.loaderTexto}>Carregando histórico…</Text>
        </View>
      ) : erro ? (
        <Text style={estilos.erro}>{erro}</Text>
      ) : !historico ? null : (
        <>
          {historico.alerta_burnout?.alerta ? (
            <View style={estilos.alertaBanner}>
              <Text style={estilos.alertaIcone}>⚠️</Text>
              <Text style={estilos.alertaTexto}>{historico.alerta_burnout.mensagem}</Text>
            </View>
          ) : null}

          {[...historico.historico].reverse().length === 0 ? (
            <View style={estilos.vazio}>
              <Text style={estilos.vazioIcone}>📭</Text>
              <Text style={estilos.semDados}>Nenhum registro neste período.</Text>
              <Text style={estilos.semDadosSub}>Comece registrando suas atividades na Home.</Text>
            </View>
          ) : (
            <View>
              {[...historico.historico].reverse().map((item, index, lista) => (
                <View key={item.data}>
                  <ItemHistorico item={item} />
                  {index < lista.length - 1 ? <View style={estilos.separador} /> : null}
                </View>
              ))}
            </View>
          )}
        </>
      )}
    </ContainerTela>
  );
}

function ItemHistorico({ item }) {
  const cor = CoresEstresse[item.nivel] || CoresEstresse.indefinido;
  const semDados = item.score === null;

  return (
    <View style={estilos.item}>
      <View style={[estilos.itemScoreWrap, { borderColor: cor, backgroundColor: Colors.surfaceMuted }]}>
        <Text style={[estilos.itemScore, { color: cor }]}>
          {semDados ? '—' : item.score}
        </Text>
      </View>
      <View style={estilos.itemConteudo}>
        <Text style={estilos.itemData}>{formatarDataBR(item.data)}</Text>
        <View style={estilos.itemNivelRow}>
          <View style={[estilos.itemPonto, { backgroundColor: cor }]} />
          <Text style={[estilos.itemNivel, { color: cor }]}>
            {semDados ? 'Sem dados' : item.nivel}
          </Text>
        </View>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  filtros: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
    backgroundColor: Colors.surfaceMuted,
    padding: Spacing.xs,
    borderRadius: BorderRadius.pill,
  },
  filtroChip: {
    flex: 1,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.pill,
    alignItems: 'center',
  },
  filtroChipSelecionado: {
    backgroundColor: Colors.primary,
    ...Shadow.sm,
  },
  filtroTexto: { color: Colors.textMuted, fontWeight: '700', fontSize: FontSize.sm },
  filtroTextoSelecionado: { color: Colors.textInverse },
  loaderWrap: { alignItems: 'center', paddingVertical: Spacing.xxl, gap: Spacing.md },
  loaderTexto: { color: Colors.textMuted, fontSize: FontSize.sm },
  erro: { color: Colors.danger, textAlign: 'center', marginTop: Spacing.lg, fontWeight: '600' },
  alertaBanner: {
    flexDirection: 'row',
    backgroundColor: Colors.warningSoft,
    borderWidth: 1,
    borderColor: '#FDE68A',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
  },
  alertaIcone: { fontSize: 24, marginRight: Spacing.sm },
  alertaTexto: { flex: 1, color: Colors.text, fontSize: FontSize.sm, lineHeight: 20 },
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
  separador: { height: Spacing.sm },
  vazio: { alignItems: 'center', paddingVertical: Spacing.xxl, gap: Spacing.sm },
  vazioIcone: { fontSize: 40 },
  semDados: { color: Colors.text, fontWeight: '700', fontSize: FontSize.md },
  semDadosSub: { color: Colors.textMuted, fontSize: FontSize.sm, textAlign: 'center' },
});
