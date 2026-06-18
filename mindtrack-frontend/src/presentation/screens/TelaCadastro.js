// TelaCadastro (US01).

import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { useAuth } from '../../application/context/AuthContext';
import { mostrarAlerta } from '../../shared/utils/alert';
import { Colors, FontSize, Gradients, Shadow, Spacing } from '../../shared/theme';
import { Botao } from '../components/Botao';
import { CardSuperficie } from '../components/CardSuperficie';
import { Input } from '../components/Input';
import { MarcaMindTrack } from '../components/MarcaMindTrack';

export function TelaCadastro({ navigation }) {
  const { cadastrar } = useAuth();
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmacao, setConfirmacao] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function handleCadastrar() {
    if (!nome.trim() || !email.trim() || !senha) {
      mostrarAlerta('Atenção', 'Preencha todos os campos.');
      return;
    }
    if (senha.length < 6) {
      mostrarAlerta('Atenção', 'A senha deve ter pelo menos 6 caracteres.');
      return;
    }
    if (senha !== confirmacao) {
      mostrarAlerta('Atenção', 'As senhas não conferem.');
      return;
    }

    setCarregando(true);
    try {
      await cadastrar({ nome: nome.trim(), email: email.trim(), senha });
      mostrarAlerta('Sucesso', 'Conta criada! Faça login para continuar.', [
        { text: 'OK', onPress: () => navigation.replace('Login') },
      ]);
    } catch (e) {
      mostrarAlerta('Erro', e.message);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <LinearGradient colors={Gradients.suave} style={estilos.fundo}>
      <View style={estilos.decor} />
      <ScrollView
        contentContainerStyle={estilos.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={estilos.topo}>
          <MarcaMindTrack compacto />
          <Text style={estilos.boasVindas}>Crie sua conta para começar o acompanhamento</Text>
        </View>

        <CardSuperficie style={estilos.formulario}>
          <View style={estilos.formLinha} />
          <Text style={estilos.formTitulo} accessibilityRole="header">
            Criar conta
          </Text>
          <Text style={estilos.formSub}>Preencha os dados abaixo</Text>

          <Input label="Nome completo" valor={nome} aoMudar={setNome} placeholder="Como podemos te chamar?" />
          <Input
            label="Email"
            valor={email}
            aoMudar={setEmail}
            placeholder="seu@email.com"
            tipoTeclado="email-address"
            autoComplete="email"
            capitalizacao="none"
          />
          <Input
            label="Senha"
            valor={senha}
            aoMudar={setSenha}
            placeholder="Mínimo 6 caracteres"
            secreto
            capitalizacao="none"
          />
          <Input
            label="Confirmar senha"
            valor={confirmacao}
            aoMudar={setConfirmacao}
            placeholder="Repita a senha"
            secreto
            capitalizacao="none"
          />

          <Botao
            titulo="Criar conta"
            onPress={handleCadastrar}
            carregando={carregando}
            acessibilidadeLabel="Criar minha conta"
          />
        </CardSuperficie>

        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={estilos.linkContainer}
          accessibilityRole="link"
        >
          <Text style={estilos.link}>
            Já tem conta? <Text style={estilos.linkBold}>Entrar</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

const estilos = StyleSheet.create({
  fundo: { flex: 1 },
  decor: {
    position: 'absolute',
    top: 40,
    right: -50,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
  },
  scroll: {
    flexGrow: 1,
    padding: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xxl,
  },
  topo: { marginBottom: Spacing.lg, gap: Spacing.sm },
  boasVindas: {
    fontSize: FontSize.md,
    color: Colors.textMuted,
    lineHeight: 22,
  },
  formulario: { ...Shadow.lg, borderColor: '#E0E7FF' },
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
  linkContainer: {
    alignItems: 'center',
    marginTop: Spacing.lg,
    padding: Spacing.md,
    minHeight: 44,
    justifyContent: 'center',
  },
  link: { fontSize: FontSize.sm, color: Colors.textMuted },
  linkBold: { color: Colors.primary, fontWeight: '700' },
});
