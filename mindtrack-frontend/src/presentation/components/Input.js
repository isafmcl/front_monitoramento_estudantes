import React, { useState } from 'react';
import { Platform, StyleSheet, Text, TextInput, View } from 'react-native';

import { BorderRadius, Colors, FontSize, Spacing } from '../../shared/theme';

export function Input({
  label,
  valor,
  aoMudar,
  placeholder,
  secreto = false,
  tipoTeclado = 'default',
  autoComplete,
  capitalizacao = 'sentences',
  erro = null,
  multiline = false,
  icone = null,
}) {
  const [focado, setFocado] = useState(false);

  return (
    <View style={estilos.container}>
      {label ? <Text style={estilos.label}>{label}</Text> : null}
      <View
        style={[
          estilos.wrapper,
          focado && estilos.wrapperFocado,
          erro && estilos.wrapperErro,
        ]}
      >
        {icone ? <Text style={estilos.icone}>{icone}</Text> : null}
        <TextInput
          style={[
            estilos.input,
            multiline && estilos.inputMultilinha,
            Platform.OS === 'web' && estilos.inputWeb,
          ]}
          value={valor}
          onChangeText={aoMudar}
          placeholder={placeholder}
          placeholderTextColor={Colors.textMuted}
          secureTextEntry={secreto}
          keyboardType={tipoTeclado}
          autoComplete={autoComplete}
          autoCapitalize={capitalizacao}
          multiline={multiline}
          onFocus={() => setFocado(true)}
          onBlur={() => setFocado(false)}
        />
      </View>
      {erro ? <Text style={estilos.erro}>{erro}</Text> : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    marginBottom: Spacing.md,
  },
  label: {
    fontSize: FontSize.sm,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.sm,
    letterSpacing: 0.2,
  },
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 52,
    paddingHorizontal: Spacing.md,
    backgroundColor: Colors.surfaceMuted,
    borderRadius: BorderRadius.md,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  wrapperFocado: {
    borderColor: Colors.borderFocus,
    backgroundColor: Colors.surface,
  },
  wrapperErro: {
    borderColor: Colors.danger,
    backgroundColor: Colors.dangerSoft,
  },
  icone: {
    fontSize: 18,
    marginRight: Spacing.sm,
  },
  input: {
    flex: 1,
    color: Colors.text,
    fontSize: FontSize.md,
    paddingVertical: Spacing.sm,
  },
  inputMultilinha: {
    minHeight: 96,
    paddingTop: Spacing.sm,
    textAlignVertical: 'top',
  },
  inputWeb: {
    outlineStyle: 'none',
  },
  erro: {
    color: Colors.danger,
    fontSize: FontSize.xs,
    marginTop: Spacing.xs,
    fontWeight: '600',
  },
});
