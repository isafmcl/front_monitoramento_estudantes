// TelaAtividadeFisica (US07).

import React, { useState } from 'react';

import { useRegistroSubmit } from '../../application/hooks/useRegistroSubmit';
import { registroService } from '../../application/services/registroService';
import {
  NivelAtividadeFisica,
  RotuloAtividadeFisica,
} from '../../domain/value_objects/enums';
import { Botao } from '../components/Botao';
import { ContainerTela } from '../components/ContainerTela';
import { OpcaoCard } from '../components/OpcaoCard';

const DESCRICOES = {
  [NivelAtividadeFisica.NULA]: 'Nenhum exercício ou movimento significativo',
  [NivelAtividadeFisica.LEVE]: 'Caminhada, alongamento ou atividade leve',
  [NivelAtividadeFisica.MODERADA]: 'Entre 30 e 60 minutos de atividade',
  [NivelAtividadeFisica.PESADA]: 'Treino intenso ou prática esportiva',
};

const INDICADORES = {
  [NivelAtividadeFisica.NULA]: '0',
  [NivelAtividadeFisica.LEVE]: '1',
  [NivelAtividadeFisica.MODERADA]: '2',
  [NivelAtividadeFisica.PESADA]: '3',
};

export function TelaAtividadeFisica({ navigation }) {
  const [nivel, setNivel] = useState(null);

  const { submeter, salvando } = useRegistroSubmit(registroService.registrarAtividadeFisica, {
    tituloSucesso: 'Atividade física registrada!',
    aoConcluir: () => navigation.goBack(),
  });

  return (
    <ContainerTela
      titulo="Atividade física"
      subtitulo="Quanto você se movimentou hoje?"
      hero
    >
      {Object.values(NivelAtividadeFisica).map((n) => (
        <OpcaoCard
          key={n}
          indicador={INDICADORES[n]}
          titulo={RotuloAtividadeFisica[n]}
          descricao={DESCRICOES[n]}
          selecionado={nivel === n}
          onPress={() => setNivel(n)}
          acessibilidadeLabel={`${RotuloAtividadeFisica[n]}. ${DESCRICOES[n]}`}
        />
      ))}

      <Botao
        titulo="Salvar registro de exercício"
        carregando={salvando}
        desabilitado={!nivel}
        onPress={() => submeter({ nivel })}
        acessibilidadeLabel="Salvar registro de atividade física"
      />
    </ContainerTela>
  );
}
