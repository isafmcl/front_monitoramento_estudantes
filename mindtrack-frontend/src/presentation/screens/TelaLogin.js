// TelaLogin (US02).

import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { useAuth } from '../../application/context/AuthContext';
import { mostrarAlerta } from '../../shared/utils/alert';
import { Colors, FontSize, Gradients, Shadow, Spacing } from '../../shared/theme';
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
    <LinearGradient colors={Gradients.suave} style={estilos.fundo}>
      <View style={estilos.decor1} />
      <View style={estilos.decor2} />
      <View style={estilos.container}>
        <View style={estilos.topo}>
          <MarcaMindTrack />
          <Text style={estilos.boasVindas}>Entre para acompanhar seu bem-estar</Text>
        </View>

        <CardSuperficie style={estilos.formulario}>
          <View style={estilos.formLinha} />
          <Text style={estilos.formTitulo} accessibilityRole="header">
            Entrar na conta
          </Text>
          <Text style={estilos.formSub}>Use o email e a senha cadastrados</Text>

          <Input
            label="Email"
            valor={email}
            aoMudar={setEmail}
            placeholder="seu@email.com"
            tipoTeclado="email-address"
            autoComplete="email"
            capitalizacao="none"
            dicaAcessibilidade="Digite seu endereço de email"
          />
          <Input
            label="Senha"
            valor={senha}
            aoMudar={setSenha}
            placeholder="Sua senha"
            secreto
            autoComplete="password"
            capitalizacao="none"
            dicaAcessibilidade="Digite sua senha de acesso"
          />

          <View style={estilos.botoes}>
            <Botao titulo="Entrar" onPress={handleEntrar} carregando={carregando} acessibilidadeLabel="Entrar na conta" />
          </View>
        </CardSuperficie>

        <TouchableOpacity
          accessibilityRole="link"
          accessibilityLabel="Criar uma nova conta"
          onPress={() => navigation.navigate('Cadastro')}
          style={estilos.linkContainer}
        >
          <Text style={estilos.link}>
            Ainda não tem conta? <Text style={estilos.linkBold}>Cadastre-se</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const estilos = StyleSheet.create({
  fundo: { flex: 1 },
  decor1: {
    position: 'absolute',
    top: -60,
    right: -40,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(79, 70, 229, 0.08)',
  },
  decor2: {
    position: 'absolute',
    bottom: -80,
    left: -60,
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: 'rgba(6, 182, 212, 0.08)',
  },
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
    fontSize: FontSize.md,
    color: Colors.textMuted,
    lineHeight: 22,
  },
  formulario: {
    ...Shadow.lg,
    borderColor: '#E0E7FF',
  },
  formLinha: {
    width: 48,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.primary,
    marginBottom: Spacing.md,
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
    lineHeight: 20,
  },
  botoes: { marginTop: Spacing.sm },
  linkContainer: {
    alignItems: 'center',
    marginTop: Spacing.xl,
    padding: Spacing.md,
    minHeight: 44,
    justifyContent: 'center',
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
