import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';

import { BorderRadius, Colors, FontSize, Shadow, Spacing } from '../../shared/theme';

/**
 * Exibe alerta de consecutividade vindo do backend (alerta_burnout).
 * Não calcula dias no front — usa dias_consecutivos da API.
 */
export function ConsecutividadeBanner({ alertaBurnout, compacto = false }) {
  if (!alertaBurnout) return null;

  if (alertaBurnout.alerta) {
    const dias = alertaBurnout.dias_consecutivos ?? 0;
    return (
      <View
        style={[estilos.banner, estilos.bannerAlerta, compacto && estilos.compacto]}
        accessibilityRole="alert"
        accessibilityLiveRegion="polite"
        accessibilityLabel={
          dias > 0
            ? `Alerta: ${dias} dias consecutivos com estresse elevado. ${alertaBurnout.mensagem || ''}`
            : `Alerta de estresse elevado. ${alertaBurnout.mensagem || ''}`
        }
      >
        <View style={[estilos.barraLateral, estilos.barraAlerta]} />
        <View style={estilos.conteudo}>
          <Text style={estilos.rotulo}>Atenção</Text>
          <Text style={estilos.titulo}>
            {dias > 0
              ? `${dias} dias seguidos com score acima de 70`
              : 'Estresse elevado detectado'}
          </Text>
          {alertaBurnout.mensagem ? (
            <Text style={estilos.texto}>{alertaBurnout.mensagem}</Text>
          ) : null}
        </View>
      </View>
    );
  }

  return (
    <View
      style={[estilos.banner, estilos.bannerPositivo, compacto && estilos.compacto]}
      accessibilityRole="text"
      accessibilityLabel="Seu bem-estar está estável. Nenhum padrão de estresse elevado nos últimos dias."
    >
      <View style={[estilos.barraLateral, estilos.barraPositivo]} />
      <View style={estilos.conteudo}>
        <Text style={estilos.rotuloPositivo}>Tudo certo</Text>
        <Text style={estilos.tituloPositivo}>Seu bem-estar está estável</Text>
        <Text style={estilos.textoPositivo}>
          Nenhum padrão de estresse elevado nos últimos dias. Continue registrando suas atividades.
        </Text>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'stretch',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
    ...Shadow.sm,
  },
  compacto: { marginBottom: Spacing.md },
  bannerAlerta: { borderColor: '#FDE68A' },
  bannerPositivo: { borderColor: '#A7F3D0' },
  barraLateral: { width: 5 },
  barraAlerta: { backgroundColor: Colors.warning },
  barraPositivo: { backgroundColor: Colors.success },
  conteudo: {
    flex: 1,
    padding: Spacing.md,
    backgroundColor: Colors.surface,
  },
  rotulo: {
    fontSize: FontSize.xs,
    fontWeight: '800',
    color: Colors.warning,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 4,
  },
  rotuloPositivo: {
    fontSize: FontSize.xs,
    fontWeight: '800',
    color: Colors.success,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 4,
  },
  titulo: {
    fontSize: FontSize.sm,
    fontWeight: '800',
    color: Colors.text,
    marginBottom: 4,
  },
  tituloPositivo: {
    fontSize: FontSize.sm,
    fontWeight: '800',
    color: Colors.text,
    marginBottom: 4,
  },
  texto: { color: Colors.textMuted, fontSize: FontSize.sm, lineHeight: 20 },
  textoPositivo: { color: Colors.textMuted, fontSize: FontSize.sm, lineHeight: 20 },
});
