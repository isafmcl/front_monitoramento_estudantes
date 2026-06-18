// TelaHome (US13 dashboard simplificado).

import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useState } from 'react';
import { Platform, RefreshControl } from 'react-native';

import { useAuth } from '../../../application/context/AuthContext';
import { useAlertasBadge } from '../../../application/hooks/useAlertas';
import { useHistoricoScore, useScore } from '../../../application/hooks/useScore';
import { ConsecutividadeBanner } from '../../components/ConsecutividadeBanner';
import { ContainerTela } from '../../components/ContainerTela';
import { DicasCard } from '../../components/DicasCard';
import { Colors } from '../../../shared/theme';
import { hoje } from '../../../shared/utils/dates';
import { BotaoHistoricoCard } from './components/BotaoHistoricoCard';
import { CabecalhoHome } from './components/CabecalhoHome';
import { GradeAtalhos } from './components/GradeAtalhos';
import { ScoreCard } from './components/ScoreCard';
import { SecaoRegistrar } from './components/SecaoRegistrar';

export function TelaHome({ navigation }) {
  const { usuario, logout } = useAuth();
  const dataHoje = hoje();
  const { score, carregando: carregandoScore, recarregar: recarregarScore } = useScore(dataHoje);
  const { historico, recarregar: recarregarHistorico } = useHistoricoScore(7);
  const {
    naoLidos,
    novoAlerta,
    limparNovoAlerta,
    recarregar: recarregarAlertas,
  } = useAlertasBadge();
  const [atualizando, setAtualizando] = useState(false);

  const atualizarTudo = useCallback(async () => {
    setAtualizando(true);
    await Promise.all([recarregarScore(), recarregarHistorico(), recarregarAlertas({ silencioso: true })]);
    setAtualizando(false);
  }, [recarregarScore, recarregarHistorico, recarregarAlertas]);

  useFocusEffect(
    useCallback(() => {
      recarregarScore({ silencioso: true });
      recarregarHistorico({ silencioso: true });
      recarregarAlertas({ silencioso: true, detectarNovos: true });
    }, [recarregarScore, recarregarHistorico, recarregarAlertas])
  );

  const alertaBurnout = historico?.alerta_burnout;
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
      <CabecalhoHome
        primeiroNome={primeiroNome}
        dataHoje={dataHoje}
        naoLidos={naoLidos}
        novoAlerta={novoAlerta}
        atualizando={atualizando}
        onAlertas={() => {
          limparNovoAlerta();
          navigation.navigate('Alertas');
        }}
        onLogout={logout}
        onAtualizar={atualizarTudo}
        onDismissToast={limparNovoAlerta}
      />

      <ScoreCard score={score} carregando={carregandoScore} dataHoje={dataHoje} />
      <ConsecutividadeBanner alertaBurnout={alertaBurnout} compacto />
      <DicasCard score={score} />

      <SecaoRegistrar />
      <GradeAtalhos navigation={navigation} score={score} />
      <BotaoHistoricoCard onPress={() => navigation.navigate('Historico')} />
    </ContainerTela>
  );
}
