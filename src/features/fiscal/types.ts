export type DasStatus = 'PAGA' | 'ABERTA' | 'VENCIDA';

export interface Das {
  id: string;
  competencia: string;
  numeroDas: string;
  vencimento: string;
  valor: number;
  status: DasStatus;
  codigoBarras?: string;
}

export interface Apuracao {
  id: string;
  competencia: string;
  receitaBase: number;
  aliquotaEfetiva: number;
  impostoCalculado: number;
}

export interface ObrigacaoAcessoria {
  id: string;
  nome: string;
  vencimento: string;
  status: string;
}

/** Guia publicada pelo escritório (PIS, COFINS, IRPJ, CSLL, ICMS, ISS). `statusEfetivo` é o que vale para o
 *  cliente: guia enviada cuja apuração mudou depois da publicação aparece como substituída. */
export type TributoGuia = 'PIS' | 'COFINS' | 'IRPJ' | 'CSLL' | 'ICMS' | 'ISS' | 'DAS' | 'INSS' | 'TERCEIROS' | 'IRRF';
export type StatusGuiaCliente = 'ENVIADA' | 'PAGA' | 'SUBSTITUIDA';
export type ConfirmacaoPagamento = 'CLIENTE' | 'ESCRITORIO' | 'RECEITA_FEDERAL';

export interface GuiaCliente {
  id: string;
  tributo: TributoGuia;
  competenciaAno: number;
  competenciaMes: number;
  vencimento: string;
  valor: number;
  status: StatusGuiaCliente;
  statusEfetivo: StatusGuiaCliente;
  desatualizada: boolean;
  valorAtualApuracao: number | null;
  arquivoNome: string;
  arquivoUrl: string | null;
  /** O extrato do imposto do mês, que segue junto da guia do DAS. */
  extratoNome?: string | null;
  extratoUrl?: string | null;
  comprovanteNome: string | null;
  comprovanteUrl: string | null;
  pagoEm: string | null;
  confirmacaoPagamento: ConfirmacaoPagamento | null;
  enviadaEm: string;
}

// ─── Comparativo de regimes tributários (painel do cliente) ──────────────────

export type RegimeComparado = 'SIMPLES' | 'PRESUMIDO' | 'REAL';

export interface ComparativoMes {
  mes: number;
  receita: number;
  simples: number | null;
  presumido: number;
  real: number;
  melhor: RegimeComparado | null;
  /** false: o Simples vem da apuração calculada; true: estimado a partir dos lançamentos. */
  estimado: boolean;
}

export interface ComparativoRegimes {
  ano: number;
  regimeAtual: string;
  melhorNoAno: RegimeComparado | null;
  economiaAnual: number;
  receita: number;
  totalSimples: number;
  totalPresumido: number;
  totalReal: number;
  meses: ComparativoMes[];
}

/** O extrato do cálculo do DAS na visão do cliente: o imposto do mês dividido entre as notas, em linguagem simples. */
export interface ExtratoDoImposto {
  ano: number;
  mes: number;
  disponivel: boolean;
  motivoIndisponivel: string | null;
  receitaBruta: number;
  valorAPagar: number;
  economiaEstimada: number;
  grupos: { descricao: string; explicacoes: string[]; receita: number; imposto: number; aPagar: number; notas: number }[];
  notas: { numero: string; descricao: string; valor: number; tratamento: string; imposto: number; aPagar: number }[];
  explicacao: string;
}
