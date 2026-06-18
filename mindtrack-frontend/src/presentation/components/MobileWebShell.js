// Envelope visual de celular ao rodar no navegador (web).

import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Platform, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { Colors, FontSize, Shadow, Spacing } from '../../shared/theme';
import { MOBILE_FRAME } from '../../shared/theme/layout';

export function MobileWebShell({ children }) {
  const { width: larguraJanela, height: alturaJanela } = useWindowDimensions();

  if (Platform.OS !== 'web') {
    return children;
  }

  const larguraTelefone = Math.min(
    MOBILE_FRAME.width,
    larguraJanela - MOBILE_FRAME.paddingPage * 2
  );
  const alturaTelefone = Math.min(
    MOBILE_FRAME.maxHeight,
    alturaJanela - MOBILE_FRAME.paddingPage * 2
  );

  return (
    <LinearGradient colors={['#E0E7FF', '#F8FAFC', '#ECFEFF']} style={estilos.pagina}>
      <View
        style={[
          estilos.telefone,
          { width: larguraTelefone, height: alturaTelefone },
        ]}
        accessibilityLabel="Aplicativo MindTrack em visualização mobile"
      >
        <View style={estilos.barraStatus}>
          <View style={estilos.notch} />
        </View>
        <View style={estilos.conteudo}>{children}</View>
      </View>
      <Text style={estilos.rodape}>MindTrack — Acompanhe seu bem-estar</Text>
    </LinearGradient>
  );
}

const estilos = StyleSheet.create({
  pagina: {
    flex: 1,
    minHeight: '100vh',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    padding: MOBILE_FRAME.paddingPage,
  },
  telefone: {
    backgroundColor: Colors.backgroundAlt,
    borderRadius: MOBILE_FRAME.borderRadius,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#C7D2FE',
    ...Shadow.lg,
  },
  barraStatus: {
    height: 32,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  notch: {
    width: 88,
    height: 5,
    borderRadius: 3,
    backgroundColor: Colors.border,
  },
  conteudo: {
    flex: 1,
    minHeight: 0,
    width: '100%',
    overflow: 'hidden',
  },
  rodape: {
    marginTop: Spacing.md,
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    textAlign: 'center',
    fontWeight: '600',
  },
});
