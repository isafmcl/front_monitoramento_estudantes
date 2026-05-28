// ContainerTela — wrapper consistente para todas as telas.

import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BorderRadius, Colors, FontSize, Shadow, Spacing } from '../../shared/theme';

export function ContainerTela({
  titulo,
  subtitulo = null,
  children,
  scroll = true,
  refreshControl,
  hero = false,
}) {
  const comportamentoTeclado =
    Platform.OS === 'ios' ? 'padding' : Platform.OS === 'android' ? 'height' : undefined;

  const cabecalho = titulo ? (
    hero ? (
      <LinearGradient
        colors={[Colors.gradientStart, Colors.gradientMid, Colors.gradientEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={estilos.hero}
      >
        <Text style={estilos.heroTitulo}>{titulo}</Text>
        {subtitulo ? <Text style={estilos.heroSubtitulo}>{subtitulo}</Text> : null}
      </LinearGradient>
    ) : (
      <View style={estilos.cabecalho}>
        <Text style={estilos.titulo}>{titulo}</Text>
        {subtitulo ? <Text style={estilos.subtitulo}>{subtitulo}</Text> : null}
      </View>
    )
  ) : null;

  const conteudo = (
    <>
      {cabecalho}
      <View style={hero ? estilos.conteudoHero : null}>{children}</View>
    </>
  );

  return (
    <SafeAreaView style={estilos.safe} edges={['top', 'left', 'right', 'bottom']}>
      <KeyboardAvoidingView behavior={comportamentoTeclado} style={estilos.flex}>
        {scroll ? (
          <ScrollView
            style={estilos.scrollFlex}
            contentContainerStyle={[
              estilos.scrollContent,
              hero && estilos.scrollContentHero,
            ]}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={Platform.OS !== 'web'}
            refreshControl={refreshControl}
          >
            {conteudo}
          </ScrollView>
        ) : (
          <View style={estilos.flex}>{conteudo}</View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.backgroundAlt,
    ...(Platform.OS === 'web' ? { minHeight: 0, height: '100%' } : {}),
  },
  flex: { flex: 1, minHeight: 0 },
  scrollFlex: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    padding: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  scrollContentHero: {
    padding: 0,
    paddingBottom: Spacing.xxl,
  },
  cabecalho: {
    marginBottom: Spacing.lg,
  },
  titulo: {
    fontSize: FontSize.xxl,
    fontWeight: '800',
    color: Colors.text,
    letterSpacing: -0.5,
  },
  subtitulo: {
    fontSize: FontSize.md,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
    lineHeight: 22,
  },
  hero: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xl,
    borderBottomLeftRadius: BorderRadius.xl,
    borderBottomRightRadius: BorderRadius.xl,
    marginBottom: Spacing.lg,
    ...Shadow.md,
  },
  heroTitulo: {
    fontSize: FontSize.xxl,
    fontWeight: '800',
    color: Colors.textInverse,
    letterSpacing: -0.5,
  },
  heroSubtitulo: {
    fontSize: FontSize.md,
    color: 'rgba(255,255,255,0.88)',
    marginTop: Spacing.xs,
    lineHeight: 22,
  },
  conteudoHero: {
    paddingHorizontal: Spacing.lg,
  },
});
