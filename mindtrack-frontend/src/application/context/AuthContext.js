// AuthContext: estado de sessão global (DAS §4.3 SessionManager).

import React, { createContext, useContext, useEffect, useState } from 'react';

import { authService } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [carregandoSessao, setCarregandoSessao] = useState(true);

  // Restaura sessão ao iniciar o app
  useEffect(() => {
    (async () => {
      const sessao = await authService.sessaoAtiva();
      setUsuario(sessao);
      setCarregandoSessao(false);
    })();
  }, []);

  const valor = {
    usuario,
    carregandoSessao,
    estaAutenticado: !!usuario,
    async login(credenciais) {
      const u = await authService.login(credenciais);
      setUsuario(u);
      return u;
    },
    async cadastrar(dados) {
      await authService.cadastrar(dados);
    },
    async logout() {
      await authService.logout();
      setUsuario(null);
    },
  };

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth deve ser usado dentro de <AuthProvider>.');
  }
  return ctx;
}
