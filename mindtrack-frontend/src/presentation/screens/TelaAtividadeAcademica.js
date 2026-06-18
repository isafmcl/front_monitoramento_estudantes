// TelaAtividadeAcademica (US04).
// Múltiplas no mesmo dia OK (sem RN-002).

import React, { useState } from 'react';

import { useRegistroSubmit } from '../../application/hooks/useRegistroSubmit';
import { registroService } from '../../application/services/registroService';
import { mostrarAlerta } from '../../shared/utils/alert';
import { Botao } from '../components/Botao';
import { ContainerTela } from '../components/ContainerTela';
import { Input } from '../components/Input';

export function TelaAtividadeAcademica({ navigation }) {
  const [descricao, setDescricao] = useState('');
  const [minutos, setMinutos] = useState('');

  const { submeter, salvando } = useRegistroSubmit(registroService.registrarAtividadeAcademica, {
    tituloSucesso: 'Atividade registrada!',
    aoConcluir: () => navigation.goBack(),
  });

  function handleRegistrar() {
    const tempoNum = parseInt(minutos, 10);
    if (!descricao.trim()) {
      mostrarAlerta('Atenção', 'Descreva a atividade acadêmica.');
      return;
    }
    if (isNaN(tempoNum) || tempoNum <= 0) {
      mostrarAlerta('Atenção', 'Informe o tempo em minutos (maior que zero).');
      return;
    }
    submeter({ descricao: descricao.trim(), tempoMinutos: tempoNum });
  }

  const valido = descricao.trim().length > 0 && parseInt(minutos, 10) > 0;

  return (
    <ContainerTela
      titulo="Atividade acadêmica"
      subtitulo="Quanto tempo você dedicou aos estudos?"
      hero
    >
      <Input
        label="O que estudou?"
        valor={descricao}
        aoMudar={setDescricao}
        placeholder="Ex: TCC, Cálculo III, Banco de Dados"
        dicaAcessibilidade="Descreva a matéria ou atividade acadêmica"
      />
      <Input
        label="Tempo dedicado (minutos)"
        valor={minutos}
        aoMudar={setMinutos}
        placeholder="Ex: 120"
        tipoTeclado="numeric"
        dicaAcessibilidade="Informe o tempo em minutos, maior que zero"
      />
      <Botao
        titulo="Salvar registro de estudos"
        carregando={salvando}
        desabilitado={!valido}
        onPress={handleRegistrar}
        acessibilidadeLabel="Salvar registro de atividade acadêmica"
      />
    </ContainerTela>
  );
}
