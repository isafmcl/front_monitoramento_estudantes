// TelaInteracaoSocial (US08).

import React, { useState } from 'react';

import { useRegistroSubmit } from '../../application/hooks/useRegistroSubmit';
import { registroService } from '../../application/services/registroService';
import {
  QualidadeInteracaoSocial,
  RotuloInteracaoSocial,
} from '../../domain/value_objects/enums';
import { Botao } from '../components/Botao';
import { ContainerTela } from '../components/ContainerTela';
import { OpcaoCard } from '../components/OpcaoCard';

const DESCRICOES = {
  [QualidadeInteracaoSocial.NULA]: 'Não interagi com outras pessoas',
  [QualidadeInteracaoSocial.RUIM]: 'Conflitos ou interações desconfortáveis',
  [QualidadeInteracaoSocial.NEUTRA]: 'Conversas superficiais ou pouco significativas',
  [QualidadeInteracaoSocial.BOA]: 'Conversas significativas ou apoio de pessoas próximas',
};

const INDICADORES = {
  [QualidadeInteracaoSocial.NULA]: '0',
  [QualidadeInteracaoSocial.RUIM]: '1',
  [QualidadeInteracaoSocial.NEUTRA]: '2',
  [QualidadeInteracaoSocial.BOA]: '3',
};

export function TelaInteracaoSocial({ navigation }) {
  const [qualidade, setQualidade] = useState(null);

  const { submeter, salvando } = useRegistroSubmit(registroService.registrarInteracaoSocial, {
    tituloSucesso: 'Interação registrada!',
    aoConcluir: () => navigation.goBack(),
  });

  const teveInteracao = qualidade !== null && qualidade !== QualidadeInteracaoSocial.NULA;

  return (
    <ContainerTela
      titulo="Interações sociais"
      subtitulo="Como foram seus contatos com outras pessoas hoje?"
      hero
    >
      {Object.values(QualidadeInteracaoSocial).map((q) => (
        <OpcaoCard
          key={q}
          indicador={INDICADORES[q]}
          titulo={RotuloInteracaoSocial[q]}
          descricao={DESCRICOES[q]}
          selecionado={qualidade === q}
          onPress={() => setQualidade(q)}
          acessibilidadeLabel={`${RotuloInteracaoSocial[q]}. ${DESCRICOES[q]}`}
        />
      ))}

      <Botao
        titulo="Salvar registro social"
        carregando={salvando}
        desabilitado={!qualidade}
        onPress={() => submeter({ qualidade, teveInteracao })}
        acessibilidadeLabel="Salvar registro de interação social"
      />
    </ContainerTela>
  );
}
