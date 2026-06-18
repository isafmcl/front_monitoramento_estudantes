// App root.
// Composição: AuthProvider → AppNavigator.

import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Platform, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AuthProvider } from './src/application/context/AuthContext';
import { MobileWebShell } from './src/presentation/components/MobileWebShell';
import { WebGlobalStyles } from './src/presentation/components/WebGlobalStyles';
import { AppNavigator } from './src/presentation/navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider style={estilos.root}>
      <WebGlobalStyles />
      <MobileWebShell>
        <AuthProvider>
          <StatusBar style="dark" />
          <AppNavigator />
        </AuthProvider>
      </MobileWebShell>
    </SafeAreaProvider>
  );
}

const estilos = StyleSheet.create({
  root: {
    flex: 1,
    ...(Platform.OS === 'web' ? { minHeight: '100vh', width: '100%' } : {}),
  },
});
