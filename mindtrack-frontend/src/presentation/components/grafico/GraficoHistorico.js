import React from 'react';
import { Text, View } from 'react-native';

import { Colors, CoresEstresse } from '../../../shared/theme';
import { formatarDataBR } from '../../../shared/utils/dates';
import { ALTURA_GRAFICO } from './constants';
import { estilos } from './estilos';
import { usePontosGrafico } from './usePontosGrafico';

/**
 * Gráfico de barras simples (sem lib externa) para histórico de scores.
 */
export function GraficoHistorico({ itens = [] }) {
  const pontos = usePontosGrafico(itens);

  if (pontos.length === 0) {
    return (
      <View style={estilos.vazio}>
        <Text style={estilos.vazioTexto}>Sem dados para exibir no gráfico.</Text>
      </View>
    );
  }

  const maxScore = Math.max(...pontos.map((p) => (p.score ?? 0)), 100);

  return (
    <View style={estilos.container}>
      <Text style={estilos.titulo}>Evolução do score</Text>
      <View style={estilos.graficoArea}>
        <View style={estilos.linhaReferencia}>
          <Text style={estilos.linhaLabel}>70</Text>
          <View style={estilos.linhaTracejada} />
        </View>
        <View style={estilos.barras}>
          {pontos.map((ponto) => {
            const semDados = ponto.score === null || ponto.score === undefined;
            const cor = CoresEstresse[ponto.nivel] || CoresEstresse.indefinido;
            const altura = semDados ? 8 : Math.max(12, (ponto.score / maxScore) * ALTURA_GRAFICO);

            return (
              <View key={ponto.data} style={estilos.coluna}>
                <Text style={estilos.valorTopo}>{semDados ? '—' : ponto.score}</Text>
                <View style={estilos.barraWrap}>
                  <View
                    style={[
                      estilos.barra,
                      {
                        height: altura,
                        backgroundColor: semDados ? Colors.unselected : cor,
                      },
                    ]}
                  />
                </View>
                <Text style={estilos.rotulo} numberOfLines={1}>
                  {formatarDataBR(ponto.data).slice(0, 5)}
                </Text>
              </View>
            );
          })}
        </View>
      </View>
      <View style={estilos.legenda}>
        {Object.entries(CoresEstresse)
          .filter(([k]) => k !== 'indefinido')
          .map(([nivel, cor]) => (
            <View key={nivel} style={estilos.legendaItem}>
              <View style={[estilos.legendaPonto, { backgroundColor: cor }]} />
              <Text style={estilos.legendaTexto}>{nivel}</Text>
            </View>
          ))}
      </View>
    </View>
  );
}
