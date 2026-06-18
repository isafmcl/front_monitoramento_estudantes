// Hook useRegistroSubmit — elimina a duplicação de loading/erro/sucesso
// que existia em CADA tela de registro do app original (DRY).

import { useCallback, useState } from 'react';

import { mostrarAlerta } from '../../shared/utils/alert';

/**
 * Recebe a função do service e devolve { submeter, salvando }.
 * @example
 *   const { submeter, salvando } = useRegistroSubmit(
 *     registroService.registrarHumor,
 *     { tituloSucesso: 'Humor registrado!', aoConcluir: voltarParaHome }
 *   );
 *   <Botao disabled={salvando} onPress={() => submeter({ nivel: 3 })} />
 */
export function useRegistroSubmit(servicoFn, { tituloSucesso, aoConcluir } = {}) {
  const [salvando, setSalvando] = useState(false);

  const submeter = useCallback(
    async (payload) => {
      setSalvando(true);
      try {
        const resultado = await servicoFn(payload);
        if (tituloSucesso) {
          mostrarAlerta('Sucesso', tituloSucesso);
        }
        aoConcluir?.(resultado);
        return resultado;
      } catch (error) {
        mostrarAlerta('Erro', error.message || 'Algo deu errado.');
        return null;
      } finally {
        setSalvando(false);
      }
    },
    [servicoFn, tituloSucesso, aoConcluir]
  );

  return { submeter, salvando };
}
