// Alertas compatíveis com web e mobile.

import { Alert, Platform } from 'react-native';

export function mostrarAlerta(titulo, mensagem, botoes) {
  if (Platform.OS === 'web') {
    window.alert([titulo, mensagem].filter(Boolean).join('\n\n'));
    const confirmar = botoes?.find((b) => b.style !== 'cancel');
    confirmar?.onPress?.();
    return;
  }
  Alert.alert(titulo, mensagem, botoes);
}
