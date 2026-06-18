// Navegação principal — DAS §4.3 shared.ui (roteamento).
// Switch entre stack autenticado e não-autenticado é feito declarativamente.

import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { ActivityIndicator, Platform, View, StyleSheet } from 'react-native';

import { useAuth } from '../../application/context/AuthContext';
import { Colors, FontSize } from '../../shared/theme';
import { envolverTela } from '../components/TelaScaffold';
import { MarcaMindTrack } from '../components/MarcaMindTrack';
import { createAppStack } from './createAppStack';
import { TelaAlimentacao } from '../screens/TelaAlimentacao';
import { TelaAtividadeAcademica } from '../screens/TelaAtividadeAcademica';
import { TelaAtividadeFisica } from '../screens/TelaAtividadeFisica';
import { TelaCadastro } from '../screens/TelaCadastro';
import { TelaAlertas } from '../screens/alertas/TelaAlertas';
import { TelaHistorico } from '../screens/historico/TelaHistorico';
import { TelaHome } from '../screens/home/TelaHome';
import { TelaHumor } from '../screens/TelaHumor';
import { TelaInteracaoSocial } from '../screens/TelaInteracaoSocial';
import { TelaLogin } from '../screens/TelaLogin';
import { TelaSono } from '../screens/TelaSono';

const Stack = createAppStack();

const opcoesTela = {
  cardStyle: { flex: 1, backgroundColor: Colors.backgroundAlt },
  ...(Platform.OS === 'web' ? { animationEnabled: false } : {}),
};

const opcoesHeader = {
  headerStyle: {
    backgroundColor: Colors.surface,
    elevation: 0,
    shadowOpacity: 0,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerTintColor: Colors.primary,
  headerTitleStyle: { fontWeight: '800', fontSize: FontSize.md },
  headerBackTitleVisible: false,
};

function StackPublico() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, ...opcoesTela }}>
      <Stack.Screen name="Login" component={envolverTela(TelaLogin)} />
      <Stack.Screen name="Cadastro" component={envolverTela(TelaCadastro)} />
    </Stack.Navigator>
  );
}

function StackPrivado() {
  return (
    <Stack.Navigator
      screenOptions={{
        ...opcoesTela,
        ...opcoesHeader,
      }}
    >
      <Stack.Screen name="Home" component={envolverTela(TelaHome)} options={{ headerShown: false }} />
      <Stack.Screen name="Humor" component={envolverTela(TelaHumor)} options={{ title: 'Humor' }} />
      <Stack.Screen name="Sono" component={envolverTela(TelaSono)} options={{ title: 'Sono' }} />
      <Stack.Screen
        name="AtividadeAcademica"
        component={envolverTela(TelaAtividadeAcademica)}
        options={{ title: 'Atividade Acadêmica' }}
      />
      <Stack.Screen
        name="Alimentacao"
        component={envolverTela(TelaAlimentacao)}
        options={{ title: 'Alimentação' }}
      />
      <Stack.Screen
        name="AtividadeFisica"
        component={envolverTela(TelaAtividadeFisica)}
        options={{ title: 'Atividade Física' }}
      />
      <Stack.Screen
        name="InteracaoSocial"
        component={envolverTela(TelaInteracaoSocial)}
        options={{ title: 'Interação Social' }}
      />
      <Stack.Screen
        name="Historico"
        component={envolverTela(TelaHistorico)}
        options={{ title: 'Histórico' }}
      />
      <Stack.Screen
        name="Alertas"
        component={envolverTela(TelaAlertas)}
        options={{ title: 'Notificações' }}
      />
    </Stack.Navigator>
  );
}

export function AppNavigator() {
  const { estaAutenticado, carregandoSessao } = useAuth();

  if (carregandoSessao) {
    return (
      <View style={estilos.splash}>
        <MarcaMindTrack />
        <ActivityIndicator size="large" color={Colors.primary} style={estilos.splashLoader} />
      </View>
    );
  }

  return (
    <NavigationContainer
      documentTitle={{ formatter: (options, route) => options?.title ?? route?.name ?? 'MindTrack' }}
    >
      <View style={Platform.OS === 'web' ? estilos.navWeb : estilos.navNativo}>
        {estaAutenticado ? <StackPrivado /> : <StackPublico />}
      </View>
    </NavigationContainer>
  );
}

const estilos = StyleSheet.create({
  navWeb: { flex: 1, overflow: 'hidden' },
  navNativo: { flex: 1 },
  splash: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.backgroundAlt,
    gap: 24,
  },
  splashLoader: {
    marginTop: 8,
  },
});
