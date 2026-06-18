// Utilitários de data — usados em todo lugar onde data precisa ser formatada.

/**
 * Converte Date para string no formato YYYY-MM-DD usando timezone local.
 * Evita o bug clássico de toISOString() que retorna UTC e pode pular um dia.
 */
export function dataParaISO(data = new Date()) {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const dia = String(data.getDate()).padStart(2, '0');
  return `${ano}-${mes}-${dia}`;
}

export function formatarDataBR(isoString) {
  const [ano, mes, dia] = isoString.split('-');
  return `${dia}/${mes}/${ano}`;
}

export function hoje() {
  return dataParaISO(new Date());
}
