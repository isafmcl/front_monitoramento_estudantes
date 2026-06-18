// TelaHumor (US03).

import React, { useState } from 'react';

import { useRegistroSubmit } from '../../application/hooks/useRegistroSubmit';
import { registroService } from '../../application/services/registroService';
import { DescricaoHumor, NivelHumor, RotuloHumor } from '../../domain/value_objects/enums';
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
    descricao: DescricaoHumor[n],
    indicador: String(n),
  }));

  return (
    <ContainerTela
      titulo="Como está seu humor?"
      subtitulo="Selecione a opção que melhor descreve como você se sente hoje"
      hero
    >
      {opcoes.map((o) => (
        <OpcaoCard
          key={o.nivel}
          indicador={o.indicador}
          titulo={o.titulo}
          descricao={o.descricao}
          selecionado={nivel === o.nivel}
          onPress={() => setNivel(o.nivel)}
          acessibilidadeLabel={`${o.titulo}. ${o.descricao}`}
        />
      ))}

      <Input
        label="Observação (opcional)"
        valor={observacao}
        aoMudar={setObservacao}
        placeholder="Algo que queira anotar sobre o dia"
        multiline
        dicaAcessibilidade="Campo opcional para anotações sobre seu humor"
      />

      <Botao
        titulo="Salvar registro de humor"
        onPress={() => submeter({ nivel, observacao: observacao.trim() || null })}
        carregando={salvando}
        desabilitado={!nivel}
        acessibilidadeLabel="Salvar registro de humor"
      />
    </ContainerTela>
  );
}
