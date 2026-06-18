import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { gerarDicas } from '../../shared/utils/dicas';
import { BorderRadius, Colors, CoresDica, FontSize, Shadow, Spacing } from '../../shared/theme';

const ROTULO_TIPO = {
  estresse: 'Estresse',
  apoio: 'Apoio',
  sono: 'Sono',
  exercicio: 'Exercício',
  registro: 'Registros',
  positivo: 'Bem-estar',
};

export function DicasCard({ score }) {
  const dicas = useMemo(() => gerarDicas(score), [score]);

  if (!dicas.length) return null;

  return (
    <View style={estilos.container} accessibilityRole="summary" accessibilityLabel="Sugestões personalizadas">
      <View style={estilos.secaoHeader}>
        <View style={estilos.secaoLinha} />
        <View>
          <Text style={estilos.secaoTitulo}>Sugestões para hoje</Text>
          <Text style={estilos.secaoSub}>Com base no seu score e registros</Text>
        </View>
      </View>
      {dicas.map((dica, index) => {
        const paleta = CoresDica[dica.tipo] || CoresDica.positivo;
        return (
          <View
            key={`${dica.titulo}-${index}`}
            style={[
              estilos.card,
              {
                backgroundColor: paleta.bg,
                borderColor: `${paleta.accent}40`,
                borderLeftColor: paleta.accent,
              },
              index > 0 && estilos.cardEspaco,
            ]}
            accessibilityLabel={`${dica.titulo}. ${dica.texto}`}
          >
            <View style={[estilos.tag, { backgroundColor: `${paleta.accent}18` }]}>
              <Text style={[estilos.tagTexto, { color: paleta.accent }]}>
                {ROTULO_TIPO[dica.tipo] || 'Dica'}
              </Text>
            </View>
            <Text style={estilos.titulo}>{dica.titulo}</Text>
            <Text style={estilos.texto}>{dica.texto}</Text>
          </View>
        );
      })}
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    marginBottom: Spacing.lg,
  },
  secaoHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  secaoLinha: {
    width: 4,
    height: 32,
    borderRadius: 2,
    backgroundColor: Colors.accent,
    marginTop: 2,
  },
  secaoTitulo: {
    fontSize: FontSize.lg,
    fontWeight: '800',
    color: Colors.text,
  },
  secaoSub: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
    marginTop: 2,
    lineHeight: 20,
  },
  card: {
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    borderWidth: 1,
    borderLeftWidth: 4,
    ...Shadow.sm,
  },
  cardEspaco: {
    marginTop: Spacing.sm,
  },
  tag: {
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.sm,
  },
  tagTexto: {
    fontSize: FontSize.xs,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  titulo: {
    fontSize: FontSize.sm,
    fontWeight: '800',
    color: Colors.text,
    marginBottom: 4,
  },
  texto: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
    lineHeight: 20,
  },
});
