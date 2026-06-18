// TelaHistorico (US13, US16).

import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Platform,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { useHistoricoScore } from '../../../application/hooks/useScore';
import { ConsecutividadeBanner } from '../../components/ConsecutividadeBanner';
import { ContainerTela } from '../../components/ContainerTela';
import { GraficoHistorico } from '../../components/grafico/GraficoHistorico';
import { BorderRadius, Colors, FontSize, Shadow, Spacing } from '../../../shared/theme';
import { ItemHistorico } from './components/ItemHistorico';
import { FILTROS_HISTORICO } from './constants/filtros';

export function TelaHistorico() {
  const [dias, setDias] = useState(7);
  const { historico, carregando, erro, recarregar } = useHistoricoScore(dias);
  const [atualizando, setAtualizando] = useState(false);

  useFocusEffect(
    useCallback(() => {
      recarregar({ silencioso: true });
    }, [recarregar])
  );

  const atualizar = useCallback(async () => {
    setAtualizando(true);
    await recarregar({ silencioso: true });
    setAtualizando(false);
  }, [recarregar]);

  const lista = historico?.historico ? [...historico.historico].reverse() : [];

  return (
    <ContainerTela
      titulo="Seu histórico"
      subtitulo="Veja como seu bem-estar evoluiu"
      hero
      scroll
      refreshControl={
        Platform.OS !== 'web' ? (
          <RefreshControl refreshing={atualizando} onRefresh={atualizar} tintColor={Colors.primary} />
        ) : undefined
      }
    >
      <View style={estilos.filtros}>
        {FILTROS_HISTORICO.map((f) => (
          <TouchableOpacity
            key={f.dias}
            accessibilityRole="button"
            accessibilityState={{ selected: dias === f.dias }}
            style={[estilos.filtroChip, dias === f.dias && estilos.filtroChipSelecionado]}
            onPress={() => setDias(f.dias)}
          >
            <Text
              style={[estilos.filtroTexto, dias === f.dias && estilos.filtroTextoSelecionado]}
            >
              {f.rotulo}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {Platform.OS === 'web' ? (
        <TouchableOpacity onPress={atualizar} style={estilos.botaoAtualizar} accessibilityRole="button">
          <Text style={estilos.botaoAtualizarTexto}>
            {atualizando ? '↻ Atualizando…' : '↻ Atualizar'}
          </Text>
        </TouchableOpacity>
      ) : null}

      {carregando && !atualizando ? (
        <View style={estilos.loaderWrap}>
          <ActivityIndicator color={Colors.primary} size="large" />
          <Text style={estilos.loaderTexto}>Carregando histórico…</Text>
        </View>
      ) : erro ? (
        <Text style={estilos.erro}>{erro}</Text>
      ) : !historico ? null : (
        <>
          <ConsecutividadeBanner alertaBurnout={historico.alerta_burnout} />
          <GraficoHistorico itens={historico.historico} />
          <Text style={estilos.secaoLista}>Detalhamento</Text>

          {lista.length === 0 ? (
            <View style={estilos.vazio}>
              <Text style={estilos.semDados}>Nenhum registro neste período</Text>
              <Text style={estilos.semDadosSub}>Comece registrando suas atividades na Home.</Text>
            </View>
          ) : (
            <View>
              {lista.map((item, index) => (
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

const estilos = StyleSheet.create({
  filtros: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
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
  filtroChipSelecionado: { backgroundColor: Colors.primary, ...Shadow.sm },
  filtroTexto: { color: Colors.textMuted, fontWeight: '700', fontSize: FontSize.sm },
  filtroTextoSelecionado: { color: Colors.textInverse },
  botaoAtualizar: {
    alignSelf: 'flex-start',
    marginBottom: Spacing.md,
    backgroundColor: Colors.primarySoft,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.pill,
  },
  botaoAtualizarTexto: { color: Colors.primary, fontWeight: '700', fontSize: FontSize.sm },
  loaderWrap: { alignItems: 'center', paddingVertical: Spacing.xxl, gap: Spacing.md },
  loaderTexto: { color: Colors.textMuted, fontSize: FontSize.sm },
  erro: { color: Colors.danger, textAlign: 'center', marginTop: Spacing.lg, fontWeight: '600' },
  secaoLista: {
    fontSize: FontSize.md,
    fontWeight: '800',
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  separador: { height: Spacing.sm },
  vazio: { alignItems: 'center', paddingVertical: Spacing.xxl, gap: Spacing.sm },
  semDados: { color: Colors.text, fontWeight: '700', fontSize: FontSize.md },
  semDadosSub: { color: Colors.textMuted, fontSize: FontSize.sm, textAlign: 'center' },
});
