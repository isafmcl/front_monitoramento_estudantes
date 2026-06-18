import React, { useEffect } from 'react';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { BorderRadius, Colors, FontSize, Shadow, Spacing } from '../../shared/theme';

const DURACAO_MS = 6000;

export function ToastNotificacao({ alerta, onPress, onDismiss }) {
  useEffect(() => {
    if (!alerta) return undefined;
    const timer = setTimeout(() => onDismiss?.(), DURACAO_MS);
    return () => clearTimeout(timer);
  }, [alerta, onDismiss]);

  if (!alerta) return null;

  return (
    <View
      style={estilos.toast}
      accessibilityRole="alert"
      accessibilityLiveRegion="assertive"
      {...(Platform.OS === 'web' ? { role: 'alert', 'aria-live': 'assertive' } : {})}
    >
      <TouchableOpacity
        style={estilos.toastConteudo}
        onPress={onPress}
        activeOpacity={0.9}
        accessibilityRole="button"
        accessibilityLabel={`Nova notificação: ${alerta.titulo}. ${alerta.mensagem}`}
        accessibilityHint="Abre a lista de notificações"
      >
        <View style={estilos.indicador} />
        <View style={estilos.textos}>
          <Text style={estilos.rotulo}>Nova notificação</Text>
          <Text style={estilos.titulo}>{alerta.titulo}</Text>
          <Text style={estilos.mensagem} numberOfLines={2}>
            {alerta.mensagem}
          </Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={onDismiss}
        style={estilos.fecharBtn}
        hitSlop={12}
        accessibilityRole="button"
        accessibilityLabel="Fechar notificação"
      >
        <Text style={estilos.fechar}>Fechar</Text>
      </TouchableOpacity>
    </View>
  );
}

const estilos = StyleSheet.create({
  toast: {
    position: 'absolute',
    top: Spacing.sm,
    left: Spacing.md,
    right: Spacing.md,
    zIndex: 100,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.lg,
  },
  toastConteudo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
  },
  indicador: {
    width: 4,
    height: '100%',
    minHeight: 48,
    backgroundColor: Colors.primary,
    borderRadius: 2,
    marginRight: Spacing.md,
  },
  textos: { flex: 1 },
  rotulo: {
    fontSize: FontSize.xs,
    fontWeight: '700',
    color: Colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  titulo: {
    fontSize: FontSize.sm,
    fontWeight: '800',
    color: Colors.text,
    marginBottom: 2,
  },
  mensagem: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    lineHeight: 16,
  },
  fecharBtn: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    minHeight: 44,
    justifyContent: 'center',
  },
  fechar: {
    fontSize: FontSize.xs,
    color: Colors.primary,
    fontWeight: '700',
  },
});
