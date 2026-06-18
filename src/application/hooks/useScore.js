// useScore — facilita consumo do EstresseService nos componentes de UI.

import { useCallback, useEffect, useState } from 'react';

import { estresseService } from '../services/estresseService';

export function useScore(data) {
  const [score, setScore] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  const recarregar = useCallback(async ({ silencioso = false } = {}) => {
    if (!silencioso) setCarregando(true);
    setErro(null);
    try {
      const dados = await estresseService.scoreDoDia(data);
      setScore(dados);
    } catch (e) {
      setErro(e.message);
    } finally {
      if (!silencioso) setCarregando(false);
    }
  }, [data]);

  useEffect(() => {
    recarregar();
  }, [recarregar]);

  return { score, carregando, erro, recarregar };
}

export function useHistoricoScore(dias = 7) {
  const [historico, setHistorico] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  const recarregar = useCallback(async ({ silencioso = false } = {}) => {
    if (!silencioso) setCarregando(true);
    setErro(null);
    try {
      const dados = await estresseService.historico(dias);
      setHistorico(dados);
    } catch (e) {
      setErro(e.message);
    } finally {
      if (!silencioso) setCarregando(false);
    }
  }, [dias]);

  useEffect(() => {
    recarregar();
  }, [recarregar]);

  return { historico, carregando, erro, recarregar };
}
