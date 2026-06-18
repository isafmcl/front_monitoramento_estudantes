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

const DESCRICOES = {
  [QualidadeAlimentacao.RUIM]: 'Ultraprocessados ou refeições puladas',
  [QualidadeAlimentacao.REGULAR]: 'Algumas refeições equilibradas',
  [QualidadeAlimentacao.OTIMA]: 'Alimentação variada e equilibrada',
};

const INDICADORES = {
  [QualidadeAlimentacao.RUIM]: '1',
  [QualidadeAlimentacao.REGULAR]: '2',
  [QualidadeAlimentacao.OTIMA]: '3',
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
          indicador={INDICADORES[q]}
          titulo={RotuloAlimentacao[q]}
          descricao={DESCRICOES[q]}
          selecionado={qualidade === q}
          onPress={() => setQualidade(q)}
          acessibilidadeLabel={`${RotuloAlimentacao[q]}. ${DESCRICOES[q]}`}
        />
      ))}

      <Botao
        titulo="Salvar registro de alimentação"
        carregando={salvando}
        desabilitado={!qualidade}
        onPress={() => submeter({ qualidade })}
        acessibilidadeLabel="Salvar registro de alimentação"
      />
    </ContainerTela>
  );
}
