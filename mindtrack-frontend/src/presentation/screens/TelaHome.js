// TelaHome (US13 dashboard simplificado).

import { useFocusEffect } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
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

import { useAuth } from '../../application/context/AuthContext';
import { useHistoricoScore, useScore } from '../../application/hooks/useScore';
import { ContainerTela } from '../components/ContainerTela';
import {
  BorderRadius,
  Colors,
  CoresAtalho,
  CoresEstresse,
  FontSize,
  Shadow,
  Spacing,
} from '../../shared/theme';
import { formatarDataBR, hoje } from '../../shared/utils/dates';

const ATALHOS = [
  { id: 'humor', chaveScore: 'humor', icone: '😊', titulo: 'Humor', dica: 'Como você se sente', tela: 'Humor', cor: CoresAtalho.humor },
  { id: 'sono', chaveScore: 'sono', icone: '🌙', titulo: 'Sono', dica: 'Qualidade do descanso', tela: 'Sono', cor: CoresAtalho.sono },
  { id: 'academica', chaveScore: 'atividade_academica', icone: '📚', titulo: 'Estudos', dica: 'Tempo dedicado', tela: 'AtividadeAcademica', cor: CoresAtalho.academica },
  { id: 'alimentacao', chaveScore: 'alimentacao', icone: '🥗', titulo: 'Alimentação', dica: 'Refeições do dia', tela: 'Alimentacao', cor: CoresAtalho.alimentacao },
  { id: 'fisica', chaveScore: 'atividade_fisica', icone: '💪', titulo: 'Exercício', dica: 'Movimento corporal', tela: 'AtividadeFisica', cor: CoresAtalho.fisica },
  { id: 'social', chaveScore: 'interacao_social', icone: '👥', titulo: 'Social', dica: 'Interações do dia', tela: 'InteracaoSocial', cor: CoresAtalho.social },
];

export function TelaHome({ navigation }) {
  const { usuario, logout } = useAuth();
  const dataHoje = hoje();
  const { score, carregando: carregandoScore, recarregar: recarregarScore } = useScore(dataHoje);
  const { historico, recarregar: recarregarHistorico } = useHistoricoScore(7);
  const [atualizando, setAtualizando] = useState(false);

  const atualizarTudo = useCallback(async () => {
    setAtualizando(true);
    await Promise.all([recarregarScore(), recarregarHistorico()]);
    setAtualizando(false);
  }, [recarregarScore, recarregarHistorico]);

  useFocusEffect(
    useCallback(() => {
      recarregarScore({ silencioso: true });
      recarregarHistorico({ silencioso: true });
    }, [recarregarScore, recarregarHistorico])
  );

  const alerta = historico?.alerta_burnout;
  const primeiroNome = (usuario?.nome ?? 'visitante').split(' ')[0];

  return (
    <ContainerTela
      scroll
      refreshControl={
        Platform.OS !== 'web' ? (
          <RefreshControl refreshing={atualizando} onRefresh={atualizarTudo} tintColor={Colors.primary} />
        ) : undefined
      }
    >
      <LinearGradient
        colors={[Colors.gradientStart, Colors.gradientMid, Colors.gradientEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={estilos.hero}
      >
        <View style={estilos.heroTopo}>
          <View>
            <Text style={estilos.saudacao}>Olá, {primeiroNome} 👋</Text>
            <Text style={estilos.heroTitulo}>Como está seu dia?</Text>
          </View>
          <TouchableOpacity onPress={logout} style={estilos.botaoSair} accessibilityRole="button">
            <Text style={estilos.botaoSairTexto}>Sair</Text>
          </TouchableOpacity>
        </View>
        {Platform.OS === 'web' ? (
          <TouchableOpacity
            onPress={atualizarTudo}
            disabled={atualizando}
            style={estilos.botaoAtualizar}
            accessibilityRole="button"
          >
            <Text style={estilos.botaoAtualizarTexto}>
              {atualizando ? '↻ Atualizando…' : '↻ Atualizar dados'}
            </Text>
          </TouchableOpacity>
        ) : null}
      </LinearGradient>

      <View style={estilos.corpo}>
        <ScoreCard score={score} carregando={carregandoScore} dataHoje={dataHoje} />

        {alerta?.alerta ? <AlertaBurnoutBanner alerta={alerta} /> : null}

        <View style={estilos.secaoHeader}>
          <Text style={estilos.secao}>Registrar hoje</Text>
          <Text style={estilos.secaoDica}>Toque para preencher</Text>
        </View>
        <GradeAtalhos navigation={navigation} score={score} />

        <TouchableOpacity
          style={estilos.botaoHistorico}
          accessibilityRole="button"
          onPress={() => navigation.navigate('Historico')}
        >
          <Text style={estilos.botaoHistoricoIcone}>📈</Text>
          <View style={estilos.botaoHistoricoTextos}>
            <Text style={estilos.botaoHistoricoTitulo}>Ver histórico completo</Text>
            <Text style={estilos.botaoHistoricoSub}>Acompanhe sua evolução</Text>
          </View>
          <Text style={estilos.botaoHistoricoSeta}>›</Text>
        </TouchableOpacity>
      </View>
    </ContainerTela>
  );
}

function GradeAtalhos({ navigation, score }) {
  const detalhes = score?.detalhes ?? {};
  const linhas = [];
  for (let i = 0; i < ATALHOS.length; i += 2) {
    linhas.push(ATALHOS.slice(i, i + 2));
  }

  return (
    <View style={estilos.grade}>
      {linhas.map((par) => (
        <View key={par.map((a) => a.id).join('-')} style={estilos.colunaAtalhos}>
          {par.map((item) => {
            const registrado = Boolean(detalhes[item.chaveScore]);
            return (
              <TouchableOpacity
                key={item.id}
                accessibilityRole="button"
                accessibilityLabel={
                  registrado ? `${item.titulo} já registrado hoje` : `Registrar ${item.titulo}`
                }
                style={[
                  estilos.atalho,
                  { backgroundColor: item.cor.bg, borderColor: item.cor.border },
                  registrado && estilos.atalhoRegistrado,
                ]}
                onPress={() => navigation.navigate(item.tela)}
                activeOpacity={0.85}
              >
                {registrado ? (
                  <View style={estilos.atalhoCheck}>
                    <Text style={estilos.atalhoCheckTexto}>✓</Text>
                  </View>
                ) : null}
                <View style={[estilos.atalhoIconeWrap, { backgroundColor: item.cor.icon }]}>
                  <Text style={estilos.atalhoIcone}>{item.icone}</Text>
                </View>
                <Text style={estilos.atalhoTitulo}>{item.titulo}</Text>
                <Text style={estilos.atalhoDica}>
                  {registrado ? 'Registrado hoje' : item.dica}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      ))}
    </View>
  );
}

function ScoreCard({ score, carregando, dataHoje }) {
  if (carregando) {
    return (
      <View style={[estilos.scoreCard, estilos.scoreCardLoading]}>
        <ActivityIndicator color={Colors.primary} size="large" />
        <Text style={estilos.scoreLoadingTexto}>Calculando seu score…</Text>
      </View>
    );
  }

  if (!score) {
    return (
      <View style={estilos.scoreCard}>
        <Text style={estilos.scoreErro}>Não foi possível carregar o score.</Text>
      </View>
    );
  }

  const nivel = score.nivel ?? 'indefinido';
  const cor = CoresEstresse[nivel] || CoresEstresse.indefinido;
  const semDados = score.score === null || score.score === undefined;
  const pct = score.percentual_dados_registrados ?? 0;

  return (
    <View style={estilos.scoreCard}>
      <View style={estilos.scoreHeader}>
        <Text style={estilos.scoreLabel}>Score de bem-estar</Text>
        <Text style={estilos.scoreData}>{formatarDataBR(dataHoje)}</Text>
      </View>

      <View style={estilos.scoreCentro}>
        <View style={[estilos.scoreCirculo, { borderColor: cor }]}>
          <Text style={estilos.scoreEmoji}>{score.emoji ?? '📊'}</Text>
          <Text style={[estilos.scoreNumero, { color: cor }]}>
            {semDados ? '—' : score.score}
          </Text>
        </View>
      </View>

      <View style={[estilos.nivelBadge, { borderColor: cor }]}>
        <View style={[estilos.nivelPonto, { backgroundColor: cor }]} />
        <Text style={[estilos.scoreNivel, { color: cor }]}>
          {semDados ? 'Sem dados ainda' : String(nivel).charAt(0).toUpperCase() + String(nivel).slice(1)}
        </Text>
      </View>

      <View style={estilos.barraProgresso}>
        <View style={[estilos.barraPreenchida, { width: `${pct}%`, backgroundColor: cor }]} />
      </View>
      <Text style={estilos.scoreDados}>
        {semDados
          ? 'Registre suas atividades para calcular o score'
          : `${pct}% das variáveis registradas hoje`}
      </Text>
    </View>
  );
}

function AlertaBurnoutBanner({ alerta }) {
  return (
    <View style={estilos.alertaBanner}>
      <Text style={estilos.alertaIcone}>⚠️</Text>
      <View style={estilos.alertaConteudo}>
        <Text style={estilos.alertaTitulo}>Atenção ao seu bem-estar</Text>
        <Text style={estilos.alertaTexto}>{alerta.mensagem}</Text>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  hero: {
    marginHorizontal: -Spacing.lg,
    marginTop: -Spacing.lg,
    padding: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xl,
    borderBottomLeftRadius: BorderRadius.xl,
    borderBottomRightRadius: BorderRadius.xl,
    marginBottom: Spacing.lg,
    ...Shadow.md,
  },
  heroTopo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  saudacao: {
    fontSize: FontSize.md,
    color: 'rgba(255,255,255,0.85)',
    fontWeight: '500',
  },
  heroTitulo: {
    fontSize: FontSize.xxl,
    fontWeight: '800',
    color: Colors.textInverse,
    marginTop: Spacing.xs,
    letterSpacing: -0.5,
  },
  botaoSair: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.pill,
  },
  botaoSairTexto: {
    color: Colors.textInverse,
    fontWeight: '700',
    fontSize: FontSize.sm,
  },
  botaoAtualizar: {
    marginTop: Spacing.md,
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.18)',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.pill,
  },
  botaoAtualizarTexto: {
    color: Colors.textInverse,
    fontWeight: '600',
    fontSize: FontSize.sm,
  },
  corpo: {
    marginTop: -Spacing.md,
  },
  scoreCard: {
    padding: Spacing.lg,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.md,
  },
  scoreCardLoading: {
    paddingVertical: Spacing.xxl,
    gap: Spacing.md,
  },
  scoreLoadingTexto: {
    color: Colors.textMuted,
    fontSize: FontSize.sm,
  },
  scoreHeader: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  scoreLabel: {
    fontSize: FontSize.sm,
    fontWeight: '700',
    color: Colors.text,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  scoreData: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    fontWeight: '600',
  },
  scoreCentro: {
    marginVertical: Spacing.sm,
  },
  scoreCirculo: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 4,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.backgroundAlt,
  },
  scoreEmoji: { fontSize: 32, marginBottom: 2 },
  scoreNumero: { fontSize: FontSize.display, fontWeight: '800', letterSpacing: -1 },
  nivelBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.pill,
    marginBottom: Spacing.md,
    gap: Spacing.sm,
    backgroundColor: Colors.surfaceMuted,
    borderWidth: 1.5,
  },
  nivelPonto: { width: 8, height: 8, borderRadius: 4 },
  scoreNivel: { fontSize: FontSize.sm, fontWeight: '700' },
  barraProgresso: {
    width: '100%',
    height: 6,
    backgroundColor: Colors.surfaceMuted,
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: Spacing.sm,
  },
  barraPreenchida: {
    height: '100%',
    borderRadius: 3,
  },
  scoreDados: {
    color: Colors.textMuted,
    fontSize: FontSize.xs,
    textAlign: 'center',
  },
  scoreErro: { color: Colors.danger, fontWeight: '600' },
  alertaBanner: {
    flexDirection: 'row',
    backgroundColor: Colors.warningSoft,
    borderWidth: 1,
    borderColor: '#FDE68A',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.lg,
    alignItems: 'flex-start',
  },
  alertaIcone: { fontSize: 24, marginRight: Spacing.sm },
  alertaConteudo: { flex: 1 },
  alertaTitulo: {
    fontSize: FontSize.sm,
    fontWeight: '800',
    color: Colors.text,
    marginBottom: 4,
  },
  alertaTexto: { color: Colors.textMuted, fontSize: FontSize.sm, lineHeight: 20 },
  secaoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: Spacing.md,
  },
  secao: { fontSize: FontSize.lg, fontWeight: '800', color: Colors.text },
  secaoDica: { fontSize: FontSize.xs, color: Colors.textMuted, fontWeight: '600' },
  grade: { marginBottom: Spacing.sm },
  colunaAtalhos: { flexDirection: 'row', gap: Spacing.sm, marginBottom: Spacing.sm },
  atalho: {
    flex: 1,
    minHeight: 118,
    borderRadius: BorderRadius.md,
    alignItems: 'flex-start',
    justifyContent: 'flex-end',
    padding: Spacing.md,
    borderWidth: 1.5,
    ...Shadow.sm,
  },
  atalhoRegistrado: {
    opacity: 0.92,
  },
  atalhoCheck: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: Colors.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
  atalhoCheckTexto: {
    color: Colors.textInverse,
    fontSize: 12,
    fontWeight: '800',
  },
  atalhoIconeWrap: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  atalhoIcone: { fontSize: 18 },
  atalhoTitulo: {
    fontSize: FontSize.sm,
    fontWeight: '800',
    color: Colors.text,
  },
  atalhoDica: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    marginTop: 2,
  },
  botaoHistorico: {
    marginTop: Spacing.md,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    ...Shadow.sm,
  },
  botaoHistoricoIcone: { fontSize: 28, marginRight: Spacing.md },
  botaoHistoricoTextos: { flex: 1 },
  botaoHistoricoTitulo: { fontSize: FontSize.md, fontWeight: '800', color: Colors.text },
  botaoHistoricoSub: { fontSize: FontSize.xs, color: Colors.textMuted, marginTop: 2 },
  botaoHistoricoSeta: { fontSize: 28, color: Colors.primary, fontWeight: '300' },
});
