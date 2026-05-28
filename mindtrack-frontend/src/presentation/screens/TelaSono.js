// TelaSono (US05).
// Captura duração + qualidade do sono. RN-005 (< 6h crítico) é tratada no backend.

import React, { useState } from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';

import { useRegistroSubmit } from '../../application/hooks/useRegistroSubmit';
import { registroService } from '../../application/services/registroService';
import { mostrarAlerta } from '../../shared/utils/alert';
import { QualidadeSono, RotuloQualidadeSono } from '../../domain/value_objects/enums';
import { Botao } from '../components/Botao';
import { ContainerTela } from '../components/ContainerTela';
import { Input } from '../components/Input';
import { OpcaoCard } from '../components/OpcaoCard';
import { Colors, FontSize, Spacing } from '../../shared/theme';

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
    <ContainerTela titulo="Como foi seu sono?" subtitulo="Registre a qualidade do seu descanso" hero>
      <Input
        label="Horas dormidas"
        valor={horas}
        aoMudar={setHoras}
        placeholder="Ex: 7.5"
        tipoTeclado="decimal-pad"
      />

      <Text style={estilos.label}>Qualidade</Text>
      {Object.values(QualidadeSono).map((q) => (
        <OpcaoCard
          key={q}
          titulo={RotuloQualidadeSono[q]}
          selecionado={qualidade === q}
          onPress={() => setQualidade(q)}
        />
      ))}

      <View style={estilos.linhaSwitch}>
        <Text style={estilos.switchLabel}>Houve interrupções?</Text>
        <Switch
          value={interrupcoes}
          onValueChange={setInterrupcoes}
          accessibilityLabel="Houve interrupções no sono"
        />
      </View>

      <Botao
        titulo="Registrar sono"
        carregando={salvando}
        desabilitado={!horasValidas || !qualidade}
        onPress={handleRegistrar}
      />
    </ContainerTela>
  );
}

const estilos = StyleSheet.create({
  label: {
    fontSize: FontSize.sm,
    fontWeight: '600',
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
  },
  switchLabel: {
    fontSize: FontSize.md,
    color: Colors.text,
  },
});
