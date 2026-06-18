import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Platform, Text, TouchableOpacity, View } from 'react-native';

import { ToastNotificacao } from '../../../../components/ToastNotificacao';
import { Gradients, Shadow } from '../../../../../shared/theme';
import { formatarDataBR } from '../../../../../shared/utils/dates';
import { estilos } from './estilos';

export function CabecalhoHome({
  primeiroNome,
  dataHoje,
  naoLidos,
  novoAlerta,
  atualizando,
  onAlertas,
  onLogout,
  onAtualizar,
  onDismissToast,
}) {
  return (
    <View style={[estilos.cabecalhoWrap, Shadow.md]}>
      <LinearGradient
        colors={Gradients.hero}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={estilos.cabecalho}
      >
        <View style={estilos.cabecalhoDecor1} />
        <View style={estilos.cabecalhoDecor2} />

        <ToastNotificacao alerta={novoAlerta} onPress={onAlertas} onDismiss={onDismissToast} />

        <View style={estilos.cabecalhoTopo}>
          <View style={estilos.cabecalhoTextos}>
            <Text style={estilos.saudacao}>Olá, {primeiroNome}</Text>
            <Text style={estilos.tituloPagina}>Painel do dia</Text>
            <Text style={estilos.dataHoje}>{formatarDataBR(dataHoje)}</Text>
          </View>
          <View style={estilos.cabecalhoAcoes}>
            <TouchableOpacity
              onPress={onAlertas}
              style={estilos.botaoAlertas}
              accessibilityRole="button"
              accessibilityLabel={`Alertas e notificações${naoLidos > 0 ? `, ${naoLidos} não lidas` : ''}`}
              accessibilityHint="Abre a lista de notificações"
            >
              <Text style={estilos.botaoAlertasTexto}>Alertas</Text>
              {naoLidos > 0 ? (
                <View style={estilos.badge} accessibilityLabel={`${naoLidos} não lidas`}>
                  <Text style={estilos.badgeTexto}>{naoLidos > 9 ? '9+' : naoLidos}</Text>
                </View>
              ) : null}
            </TouchableOpacity>
            <TouchableOpacity
              onPress={onLogout}
              style={estilos.botaoSair}
              accessibilityRole="button"
              accessibilityLabel="Sair da conta"
            >
              <Text style={estilos.botaoSairTexto}>Sair</Text>
            </TouchableOpacity>
          </View>
        </View>

        {Platform.OS === 'web' ? (
          <TouchableOpacity
            onPress={onAtualizar}
            disabled={atualizando}
            style={estilos.botaoAtualizar}
            accessibilityRole="button"
            accessibilityLabel="Atualizar dados do painel"
          >
            <Text style={estilos.botaoAtualizarTexto}>
              {atualizando ? 'Atualizando…' : 'Atualizar dados'}
            </Text>
          </TouchableOpacity>
        ) : null}
      </LinearGradient>
    </View>
  );
}
