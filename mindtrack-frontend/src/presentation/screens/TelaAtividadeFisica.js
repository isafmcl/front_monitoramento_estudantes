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

const ICONES = {
  [NivelAtividadeFisica.NULA]: '🛋️',
  [NivelAtividadeFisica.LEVE]: '🚶',
  [NivelAtividadeFisica.MODERADA]: '🏃',
  [NivelAtividadeFisica.PESADA]: '🏋️',
};

const DESCRICOES = {
  [NivelAtividadeFisica.NULA]: 'Dia sem exercícios',
  [NivelAtividadeFisica.LEVE]: 'Caminhada, alongamento',
  [NivelAtividadeFisica.MODERADA]: '30-60 min de atividade',
  [NivelAtividadeFisica.PESADA]: 'Treino intenso, esporte',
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
      subtitulo="Como foi seu movimento hoje?"
      hero
    >
      {Object.values(NivelAtividadeFisica).map((n) => (
        <OpcaoCard
          key={n}
          icone={ICONES[n]}
          titulo={RotuloAtividadeFisica[n]}
          descricao={DESCRICOES[n]}
          selecionado={nivel === n}
          onPress={() => setNivel(n)}
        />
      ))}

      <Botao
        titulo="Registrar atividade física"
        carregando={salvando}
        desabilitado={!nivel}
        onPress={() => submeter({ nivel })}
      />
    </ContainerTela>
  );
}
