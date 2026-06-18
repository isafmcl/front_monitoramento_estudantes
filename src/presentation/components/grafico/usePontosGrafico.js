import { useMemo } from 'react';

export function usePontosGrafico(itens = []) {
  return useMemo(() => {
    const comDados = itens.filter((i) => i.score !== null && i.score !== undefined);
    if (comDados.length === 0) return [];
    return [...itens].sort((a, b) => a.data.localeCompare(b.data));
  }, [itens]);
}
