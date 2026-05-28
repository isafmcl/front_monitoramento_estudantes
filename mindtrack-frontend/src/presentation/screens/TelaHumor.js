// TelaHumor (US03).

import React, { useState } from 'react';

import { useRegistroSubmit } from '../../application/hooks/useRegistroSubmit';
import { registroService } from '../../application/services/registroService';
import { EmojiHumor, NivelHumor, RotuloHumor } from '../../domain/value_objects/enums';
import { Botao } from '../components/Botao';
import { ContainerTela } from '../components/ContainerTela';
import { Input } from '../components/Input';
import { OpcaoCard } from '../components/OpcaoCard';

export function TelaHumor({ navigation }) {
  const [nivel, setNivel] = useState(null);
  const [observacao, setObservacao] = useState('');

  const { submeter, salvando } = useRegistroSubmit(registroService.registrarHumor, {
    tituloSucesso: 'Humor registrado!',
    aoConcluir: () => navigation.goBack(),
  });

  const opcoes = Object.values(NivelHumor).map((n) => ({
    nivel: n,
    titulo: RotuloHumor[n],
    icone: EmojiHumor[n],
  }));

  return (
    <ContainerTela titulo="Como está seu humor?" subtitulo="Escolha o que mais combina com você hoje" hero>
      {opcoes.map((o) => (
        <OpcaoCard
          key={o.nivel}
          icone={o.icone}
          titulo={o.titulo}
          selecionado={nivel === o.nivel}
          onPress={() => setNivel(o.nivel)}
        />
      ))}

      <Input
        label="Observação (opcional)"
        valor={observacao}
        aoMudar={setObservacao}
        placeholder="Algo que queira anotar sobre o dia"
        multiline
      />

      <Botao
        titulo="Registrar humor"
        onPress={() => submeter({ nivel, observacao: observacao.trim() || null })}
        carregando={salvando}
        desabilitado={!nivel}
      />
    </ContainerTela>
  );
}
