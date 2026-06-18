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
  dicaAcessibilidade = null,
}) {
  const [focado, setFocado] = useState(false);
  const idCampo = label ? label.toLowerCase().replace(/\s+/g, '-') : undefined;

  return (
    <View style={estilos.container}>
      {label ? (
        <Text style={estilos.label} nativeID={idCampo}>
          {label}
        </Text>
      ) : null}
      <View
        style={[
          estilos.wrapper,
          focado && estilos.wrapperFocado,
          erro && estilos.wrapperErro,
        ]}
      >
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
          accessibilityLabel={label}
          accessibilityHint={dicaAcessibilidade ?? undefined}
          aria-label={label}
          aria-invalid={erro ? true : undefined}
          aria-describedby={erro ? `${idCampo}-erro` : idCampo}
          nativeID={idCampo}
        />
      </View>
      {erro ? (
        <Text style={estilos.erro} nativeID={`${idCampo}-erro`} accessibilityRole="alert">
          {erro}
        </Text>
      ) : null}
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
  },
  wrapper: {
    minHeight: 52,
    paddingHorizontal: Spacing.md,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  wrapperFocado: {
    borderColor: Colors.borderFocus,
    ...(Platform.OS === 'web' ? { boxShadow: `0 0 0 3px ${Colors.focusRing}` } : {}),
  },
  wrapperErro: {
    borderColor: Colors.danger,
    backgroundColor: Colors.dangerSoft,
  },
  input: {
    flex: 1,
    color: Colors.text,
    fontSize: FontSize.md,
    paddingVertical: Spacing.sm,
    minHeight: 48,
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
