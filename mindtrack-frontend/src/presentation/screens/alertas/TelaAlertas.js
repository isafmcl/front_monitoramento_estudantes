// TelaAlertas (US14) — centro de notificações in-app.

import React, { useState } from 'react';
import {
  ActivityIndicator,
  Platform,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { useAlertas } from '../../../application/hooks/useAlertas';
import { ContainerTela } from '../../components/ContainerTela';
import { BorderRadius, Colors, FontSize, Shadow, Spacing } from '../../../shared/theme';
import { ItemAlerta } from './components/ItemAlerta';
import { FILTROS_ALERTAS } from './constants/filtros';

export function TelaAlertas() {
  const [filtro, setFiltro] = useState('todos');
  const apenasNaoLidos = filtro === 'nao_lidos';
  const { alertas, carregando, erro, recarregar, marcarLido } = useAlertas({
    apenasNaoLidos,
    polling: true,
  });
  const [atualizando, setAtualizando] = useState(false);
  const [marcandoId, setMarcandoId] = useState(null);

  async function atualizar() {
    setAtualizando(true);
    await recarregar({ silencioso: true });
    setAtualizando(false);
  }

  async function handleMarcarLido(alerta) {
    if (alerta.lido) return;
    setMarcandoId(alerta.id);
    try {
      await marcarLido(alerta.id);
    } finally {
      setMarcandoId(null);
    }
  }

  return (
    <ContainerTela
      titulo="Notificações"
      subtitulo="Alertas sobre seu bem-estar"
      hero
      scroll
      refreshControl={
        Platform.OS !== 'web' ? (
          <RefreshControl refreshing={atualizando} onRefresh={atualizar} tintColor={Colors.primary} />
        ) : undefined
      }
    >
      <View style={estilos.filtros}>
        {FILTROS_ALERTAS.map((f) => (
          <TouchableOpacity
            key={f.id}
            accessibilityRole="button"
            accessibilityState={{ selected: filtro === f.id }}
            style={[estilos.filtroChip, filtro === f.id && estilos.filtroChipSelecionado]}
            onPress={() => setFiltro(f.id)}
          >
            <Text style={[estilos.filtroTexto, filtro === f.id && estilos.filtroTextoSelecionado]}>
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
          <Text style={estilos.loaderTexto}>Carregando alertas…</Text>
        </View>
      ) : erro ? (
        <Text style={estilos.erro}>{erro}</Text>
      ) : alertas.length === 0 ? (
        <View style={estilos.vazio}>
          <Text style={estilos.vazioTitulo}>
            {apenasNaoLidos ? 'Nenhum alerta não lido' : 'Nenhum alerta ainda'}
          </Text>
          <Text style={estilos.vazioSub}>
            Você será avisado quando houver algo importante sobre seu bem-estar.
          </Text>
        </View>
      ) : (
        <View style={estilos.lista}>
          {alertas.map((alerta) => (
            <ItemAlerta
              key={alerta.id}
              alerta={alerta}
              marcando={marcandoId === alerta.id}
              onPress={() => handleMarcarLido(alerta)}
            />
          ))}
        </View>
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
  erro: { color: Colors.danger, textAlign: 'center', fontWeight: '600' },
  vazio: { alignItems: 'center', paddingVertical: Spacing.xxl, gap: Spacing.sm },
  vazioTitulo: { fontSize: FontSize.md, fontWeight: '800', color: Colors.text },
  vazioSub: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: Spacing.lg,
  },
  lista: { gap: Spacing.sm },
});
