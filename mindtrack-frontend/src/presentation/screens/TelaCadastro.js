// TelaCadastro (US01).

import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { useAuth } from '../../application/context/AuthContext';
import { mostrarAlerta } from '../../shared/utils/alert';
import { Colors, FontSize, Shadow, Spacing } from '../../shared/theme';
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
    <LinearGradient
      colors={[Colors.accentSoft, Colors.backgroundAlt, Colors.primarySoft]}
      style={estilos.fundo}
    >
      <ScrollView
        contentContainerStyle={estilos.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={estilos.topo}>
          <MarcaMindTrack compacto />
          <Text style={estilos.boasVindas}>Comece sua jornada de autocuidado ✨</Text>
        </View>

        <CardSuperficie style={estilos.formulario}>
          <Text style={estilos.formTitulo}>Criar conta</Text>
          <Text style={estilos.formSub}>Leva menos de 1 minuto</Text>

          <Input label="Nome completo" icone="👤" valor={nome} aoMudar={setNome} placeholder="Como podemos te chamar?" />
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
            placeholder="Mínimo 6 caracteres"
            secreto
            capitalizacao="none"
          />
          <Input
            label="Confirmar senha"
            icone="🔒"
            valor={confirmacao}
            aoMudar={setConfirmacao}
            secreto
            capitalizacao="none"
          />

          <Botao titulo="Criar minha conta" onPress={handleCadastrar} carregando={carregando} />
        </CardSuperficie>

        <TouchableOpacity onPress={() => navigation.goBack()} style={estilos.linkContainer}>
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
  scroll: {
    flexGrow: 1,
    padding: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xxl,
  },
  topo: {
    marginBottom: Spacing.lg,
    gap: Spacing.sm,
  },
  boasVindas: {
    fontSize: FontSize.md,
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
  linkContainer: { alignItems: 'center', marginTop: Spacing.lg, padding: Spacing.md },
  link: { fontSize: FontSize.sm, color: Colors.textMuted },
  linkBold: { color: Colors.primary, fontWeight: '700' },
});
