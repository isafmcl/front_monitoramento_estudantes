// ContainerTela — wrapper consistente para todas as telas.

import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CabecalhoHero } from './components/CabecalhoHero';
import { CabecalhoPadrao } from './components/CabecalhoPadrao';
import { estilos } from './estilos';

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
      <CabecalhoHero titulo={titulo} subtitulo={subtitulo} />
    ) : (
      <CabecalhoPadrao titulo={titulo} subtitulo={subtitulo} />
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
