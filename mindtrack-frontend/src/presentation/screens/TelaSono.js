// TelaSono (US05).

import React, { useState } from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';

import { useRegistroSubmit } from '../../application/hooks/useRegistroSubmit';
import { registroService } from '../../application/services/registroService';
import { mostrarAlerta } from '../../shared/utils/alert';
import { QualidadeSono, RotuloQualidadeSono } from '../../domain/value_objects/enums';
import { A11y, Colors, FontSize, Spacing } from '../../shared/theme';
import { Botao } from '../components/Botao';
import { ContainerTela } from '../components/ContainerTela';
import { Input } from '../components/Input';
import { OpcaoCard } from '../components/OpcaoCard';

const DESCRICOES = {
  [QualidadeSono.RUIM]: 'Acordei cansado ou dormi mal',
  [QualidadeSono.REGULAR]: 'Descanso mediano, com algumas dificuldades',
  [QualidadeSono.OTIMO]: 'Acordei descansado e revigorado',
};

const INDICADORES = {
  [QualidadeSono.RUIM]: '1',
  [QualidadeSono.REGULAR]: '2',
  [QualidadeSono.OTIMO]: '3',
};

export function TelaSono({ navigation }) {
  const [horas, setHoras] = useState('');
  const [qualidade, setQualidade] = useState(null);
  const [interrupcoes, setInterrupcoes] = useState(false);

  const { submeter, salvando } = useRegistroSubmit(registroService.registrarSono, {
    tituloSucesso: 'Sono registrado!',
    aoConcluir: () => navigation.goBack(),
  });

  function handleRegistrar() {
    const horasNum = parseFloat(horas.replace(',', '.'));
    if (isNaN(horasNum) || horasNum < 0 || horasNum > 24) {
      mostrarAlerta('Atenção', 'Informe as horas dormidas entre 0 e 24.');
      return;
    }
    submeter({
      horasDormidas: horasNum,
      qualidade,
      houveInterrupcoes: interrupcoes,
    });
  }

  const horasValidas = !isNaN(parseFloat(horas)) && parseFloat(horas) >= 0 && parseFloat(horas) <= 24;

  return (
    <ContainerTela
      titulo="Como foi seu sono?"
      subtitulo="Informe quantas horas dormiu e a qualidade do descanso"
      hero
    >
      <Input
        label="Horas dormidas"
        valor={horas}
        aoMudar={setHoras}
        placeholder="Ex: 7.5"
        tipoTeclado="decimal-pad"
        dicaAcessibilidade="Informe um valor entre 0 e 24 horas"
      />

      <Text style={estilos.label} accessibilityRole="header">
        Qualidade do sono
      </Text>
      {Object.values(QualidadeSono).map((q) => (
        <OpcaoCard
          key={q}
          indicador={INDICADORES[q]}
          titulo={RotuloQualidadeSono[q]}
          descricao={DESCRICOES[q]}
          selecionado={qualidade === q}
          onPress={() => setQualidade(q)}
          acessibilidadeLabel={`${RotuloQualidadeSono[q]}. ${DESCRICOES[q]}`}
        />
      ))}

      <View style={estilos.linhaSwitch}>
        <Text style={estilos.switchLabel} nativeID="switch-interrupcoes">
          Houve interrupções durante o sono?
        </Text>
        <Switch
          value={interrupcoes}
          onValueChange={setInterrupcoes}
          accessibilityLabel="Houve interrupções durante o sono"
          accessibilityHint="Ative se acordou durante a noite"
          accessibilityRole="switch"
        />
      </View>

      <Botao
        titulo="Salvar registro de sono"
        carregando={salvando}
        desabilitado={!horasValidas || !qualidade}
        onPress={handleRegistrar}
        acessibilidadeLabel="Salvar registro de sono"
      />
    </ContainerTela>
  );
}

const estilos = StyleSheet.create({
  label: {
    fontSize: FontSize.sm,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.sm,
    marginTop: Spacing.sm,
  },
  linhaSwitch: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.md,
    marginBottom: Spacing.md,
    minHeight: A11y.minToque,
  },
  switchLabel: {
    fontSize: FontSize.md,
    color: Colors.text,
    flex: 1,
    marginRight: Spacing.md,
    lineHeight: 22,
  },
});
