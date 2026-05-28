// TelaLogin (US02).

import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { useAuth } from '../../application/context/AuthContext';
import { mostrarAlerta } from '../../shared/utils/alert';
import { Colors, FontSize, Shadow, Spacing } from '../../shared/theme';
import { Botao } from '../components/Botao';
import { CardSuperficie } from '../components/CardSuperficie';
import { Input } from '../components/Input';
import { MarcaMindTrack } from '../components/MarcaMindTrack';

export function TelaLogin({ navigation }) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function handleEntrar() {
    if (!email.trim() || !senha) {
      mostrarAlerta('Atenção', 'Preencha email e senha.');
      return;
    }
    setCarregando(true);
    try {
      await login({ email: email.trim(), senha });
    } catch (e) {
      mostrarAlerta('Erro', e.message);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <LinearGradient
      colors={[Colors.primarySoft, Colors.backgroundAlt, Colors.accentSoft]}
      style={estilos.fundo}
    >
      <View style={estilos.container}>
        <View style={estilos.topo}>
          <MarcaMindTrack />
          <Text style={estilos.boasVindas}>Que bom ter você de volta 💜</Text>
        </View>

        <CardSuperficie style={estilos.formulario}>
          <Text style={estilos.formTitulo}>Entrar na conta</Text>
          <Text style={estilos.formSub}>Acompanhe seu bem-estar diário</Text>

          <Input
            label="Email"
            icone="✉️"
            valor={email}
            aoMudar={setEmail}
            placeholder="seu@email.com"
            tipoTeclado="email-address"
            autoComplete="email"
            capitalizacao="none"
          />
          <Input
            label="Senha"
            icone="🔒"
            valor={senha}
            aoMudar={setSenha}
            placeholder="••••••••"
            secreto
            autoComplete="password"
            capitalizacao="none"
          />

          <View style={estilos.botoes}>
            <Botao titulo="Entrar" onPress={handleEntrar} carregando={carregando} />
          </View>
        </CardSuperficie>

        <TouchableOpacity
          accessibilityRole="link"
          onPress={() => navigation.navigate('Cadastro')}
          style={estilos.linkContainer}
        >
          <Text style={estilos.link}>
            Ainda não tem conta? <Text style={estilos.linkBold}>Cadastre-se grátis</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const estilos = StyleSheet.create({
  fundo: { flex: 1 },
  container: {
    flex: 1,
    padding: Spacing.lg,
    paddingTop: Spacing.xxl,
    justifyContent: 'center',
  },
  topo: {
    marginBottom: Spacing.xl,
    gap: Spacing.md,
  },
  boasVindas: {
    fontSize: FontSize.lg,
    color: Colors.textMuted,
    fontWeight: '500',
  },
  formulario: {
    ...Shadow.lg,
  },
  formTitulo: {
    fontSize: FontSize.xl,
    fontWeight: '800',
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  formSub: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
    marginBottom: Spacing.lg,
  },
  botoes: { marginTop: Spacing.sm },
  linkContainer: {
    alignItems: 'center',
    marginTop: Spacing.xl,
    padding: Spacing.md,
  },
  link: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
  },
  linkBold: {
    color: Colors.primary,
    fontWeight: '700',
  },
});
