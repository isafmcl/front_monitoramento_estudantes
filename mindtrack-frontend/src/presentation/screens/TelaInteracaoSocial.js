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

const ICONES = {
  [QualidadeInteracaoSocial.NULA]: '🤐',
  [QualidadeInteracaoSocial.RUIM]: '😞',
  [QualidadeInteracaoSocial.NEUTRA]: '😐',
  [QualidadeInteracaoSocial.BOA]: '🤝',
};

const DESCRICOES = {
  [QualidadeInteracaoSocial.NULA]: 'Não interagi com ninguém',
  [QualidadeInteracaoSocial.RUIM]: 'Conflitos, desconforto',
  [QualidadeInteracaoSocial.NEUTRA]: 'Interações superficiais',
  [QualidadeInteracaoSocial.BOA]: 'Conversa significativa, amigos próximos',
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
      subtitulo="Como foram seus contatos hoje?"
      hero
    >
      {Object.values(QualidadeInteracaoSocial).map((q) => (
        <OpcaoCard
          key={q}
          icone={ICONES[q]}
          titulo={RotuloInteracaoSocial[q]}
          descricao={DESCRICOES[q]}
          selecionado={qualidade === q}
          onPress={() => setQualidade(q)}
        />
      ))}

      <Botao
        titulo="Registrar interação"
        carregando={salvando}
        desabilitado={!qualidade}
        onPress={() => submeter({ qualidade, teveInteracao })}
      />
    </ContainerTela>
  );
}
