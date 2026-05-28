// TelaAlimentacao (US06).

import React, { useState } from 'react';

import { useRegistroSubmit } from '../../application/hooks/useRegistroSubmit';
import { registroService } from '../../application/services/registroService';
import {
  QualidadeAlimentacao,
  RotuloAlimentacao,
} from '../../domain/value_objects/enums';
import { Botao } from '../components/Botao';
import { ContainerTela } from '../components/ContainerTela';
import { OpcaoCard } from '../components/OpcaoCard';

const ICONES = {
  [QualidadeAlimentacao.RUIM]: '🍔',
  [QualidadeAlimentacao.REGULAR]: '🥗',
  [QualidadeAlimentacao.OTIMA]: '🍎',
};

const DESCRICOES = {
  [QualidadeAlimentacao.RUIM]: 'Ultraprocessados, pulei refeições',
  [QualidadeAlimentacao.REGULAR]: 'Algumas refeições equilibradas',
  [QualidadeAlimentacao.OTIMA]: 'Variada, equilibrada, hidratada',
};

export function TelaAlimentacao({ navigation }) {
  const [qualidade, setQualidade] = useState(null);

  const { submeter, salvando } = useRegistroSubmit(registroService.registrarAlimentacao, {
    tituloSucesso: 'Alimentação registrada!',
    aoConcluir: () => navigation.goBack(),
  });

  return (
    <ContainerTela
      titulo="Alimentação do dia"
      subtitulo="Como foram suas refeições hoje?"
      hero
    >
      {Object.values(QualidadeAlimentacao).map((q) => (
        <OpcaoCard
          key={q}
          icone={ICONES[q]}
          titulo={RotuloAlimentacao[q]}
          descricao={DESCRICOES[q]}
          selecionado={qualidade === q}
          onPress={() => setQualidade(q)}
        />
      ))}

      <Botao
        titulo="Registrar alimentação"
        carregando={salvando}
        desabilitado={!qualidade}
        onPress={() => submeter({ qualidade })}
      />
    </ContainerTela>
  );
}
