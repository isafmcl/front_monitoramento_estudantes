// useAlertas — lista, badge, polling e detecção de alertas novos.

import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useEffect, useRef, useState } from 'react';

import { alertaService } from '../services/alertaService';

const INTERVALO_POLLING_MS = 60_000;

export function useAlertas({ apenasNaoLidos = false, polling = true } = {}) {
  const [alertas, setAlertas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [novoAlerta, setNovoAlerta] = useState(null);
  const idsConhecidosRef = useRef(new Set());
  const primeiraCargaRef = useRef(true);

  const recarregar = useCallback(
    async ({ silencioso = false, detectarNovos = false } = {}) => {
      if (!silencioso) setCarregando(true);
      setErro(null);
      try {
        const dados = await alertaService.listarAlertas(apenasNaoLidos);
        const lista = Array.isArray(dados) ? dados : [];

        if (detectarNovos && !primeiraCargaRef.current) {
          const novo = lista.find((a) => !a.lido && !idsConhecidosRef.current.has(a.id));
          if (novo) setNovoAlerta(novo);
        }

        idsConhecidosRef.current = new Set(lista.map((a) => a.id));
        primeiraCargaRef.current = false;
        setAlertas(lista);
      } catch (e) {
        setErro(e.message);
      } finally {
        if (!silencioso) setCarregando(false);
      }
    },
    [apenasNaoLidos]
  );

  const marcarLido = useCallback(
    async (id) => {
      await alertaService.marcarLido(id);
      setAlertas((prev) =>
        apenasNaoLidos ? prev.filter((a) => a.id !== id) : prev.map((a) => (a.id === id ? { ...a, lido: true } : a))
      );
    },
    [apenasNaoLidos]
  );

  const limparNovoAlerta = useCallback(() => setNovoAlerta(null), []);

  useEffect(() => {
    primeiraCargaRef.current = true;
    idsConhecidosRef.current = new Set();
    recarregar();
  }, [recarregar]);

  useFocusEffect(
    useCallback(() => {
      recarregar({ silencioso: true, detectarNovos: true });
    }, [recarregar])
  );

  useEffect(() => {
    if (!polling) return undefined;
    const timer = setInterval(() => {
      recarregar({ silencioso: true, detectarNovos: true });
    }, INTERVALO_POLLING_MS);
    return () => clearInterval(timer);
  }, [polling, recarregar]);

  const naoLidos = alertas.filter((a) => !a.lido).length;

  return {
    alertas,
    carregando,
    erro,
    naoLidos,
    novoAlerta,
    limparNovoAlerta,
    recarregar,
    marcarLido,
  };
}

/** Hook leve só para badge + toast na Home (sempre não lidos). */
export function useAlertasBadge() {
  return useAlertas({ apenasNaoLidos: true, polling: true });
}
