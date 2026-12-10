export type ScreenId =
  | 'login'
  | 'overview'
  | 'investments'
  | 'financial'
  | 'planning'
  | 'ai'
  | 'settings';

export interface WealthMonthPoint {
  month: string;
  fullMonth: string;
  patrimonio: number;
  investido: number;
  cdiBase: number;
  carteiraPct: number;
  cdiPct: number;
}

export interface AllocationSlice {
  id: string;
  label: string;
  percentage: number;
  value: number;
  color: string;
}

export interface InvestmentHolding {
  id: string;
  name: string;
  assetClass: 'Renda fixa' | 'Fundos' | 'Ações' | 'Fundos imobiliários';
  institution: string;
  liquidity: string;
  value: number;
  sharePct: number;
  monthReturnPct: number;
  ytdReturnPct: number;
  twelveMonthReturnPct: number;
}

export interface ExpenseCategory {
  id: string;
  name: string;
  amount: number;
  previousMonthAmount: number;
  color: string;
}

export interface TransactionItem {
  id: string;
  description: string;
  category: string;
  date: string;
  amount: number;
  type: 'entrada' | 'saida';
  account: string;
}

export interface RecurringExpense {
  id: string;
  name: string;
  category: string;
  dueDay: string;
  amount: number;
}

export interface FinancialGoal {
  id: string;
  title: string;
  horizon: string;
  targetAmount: number;
  currentAmount: number;
  progressPct: number;
  monthlyContribution: number;
  estimatedDeadline: string;
  periodicReview: string;
  note: string;
}

export interface AiInsight {
  id: string;
  category: string;
  title: string;
  headline: string;
  detail: string;
  metricLabel: string;
  tone: 'positive' | 'attention' | 'neutral';
  targetScreen: ScreenId;
}

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function formatBRLCompact(value: number): string {
  if (value >= 1_000_000) {
    return `R$ ${(value / 1_000_000).toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })} mi`;
  }
  if (value >= 1_000) {
    return `R$ ${Math.round(value / 1_000).toLocaleString('pt-BR')} mil`;
  }
  return formatBRL(value);
}

export function formatPct(value: number, showSign = true): string {
  const sign = showSign && value > 0 ? '+' : '';
  return `${sign}${value.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}%`;
}

export const USER_PROFILE = {
  firstName: 'Rafael',
  fullName: 'Rafael Mendes',
  email: 'rafael.mendes@exemplo.com.br',
  tier: 'Private Client',
  advisor: 'Consultoria Patrimonial Dedicada',
  avatarUrl: '/src/assets/images/avatar_rafael_1796910629878.jpg',
  loginVisualUrl: '/src/assets/images/login_wealth_architecture_1796910627635.jpg',
  lastUpdated: 'Atualizado hoje às 09:42',
};

export const SUMMARY_METRICS = {
  patrimonioTotal: 1245830.0,
  patrimonioVariation12mPct: 8.4,
  patrimonioVariation12mValue: 96540.0,
  investimentos: 985400.0,
  saldoDisponivel: 42830.0,
  receitasMes: 18500.0,
  despesasMes: 9240.0,
  saldoMensal: 9260.0,
  despesasMesAnterior: 8867.0,
  comparativoDespesasPct: 4.2,
};

// 12-month history progressing from R$ 1.149.290,00 -> R$ 1.245.830,00 (+8,4%)
export const WEALTH_EVOLUTION_12M: WealthMonthPoint[] = [
  { month: 'Jan', fullMonth: 'Jan/26', patrimonio: 1149290, investido: 876500, cdiBase: 100.0, carteiraPct: 0.0, cdiPct: 0.0 },
  { month: 'Fev', fullMonth: 'Fev/26', patrimonio: 1158420, investido: 886100, cdiBase: 100.85, carteiraPct: 1.05, cdiPct: 0.85 },
  { month: 'Mar', fullMonth: 'Mar/26', patrimonio: 1166150, investido: 895400, cdiBase: 101.76, carteiraPct: 2.02, cdiPct: 1.76 },
  { month: 'Abr', fullMonth: 'Abr/26', patrimonio: 1173800, investido: 904200, cdiBase: 102.68, carteiraPct: 2.89, cdiPct: 2.68 },
  { month: 'Mai', fullMonth: 'Mai/26', patrimonio: 1184210, investido: 915800, cdiBase: 103.61, carteiraPct: 4.15, cdiPct: 3.61 },
  { month: 'Jun', fullMonth: 'Jun/26', patrimonio: 1191940, investido: 924500, cdiBase: 104.52, carteiraPct: 5.08, cdiPct: 4.52 },
  { month: 'Jul', fullMonth: 'Jul/26', patrimonio: 1202680, investido: 936200, cdiBase: 105.48, carteiraPct: 6.32, cdiPct: 5.48 },
  { month: 'Ago', fullMonth: 'Ago/26', patrimonio: 1209500, investido: 943900, cdiBase: 106.45, carteiraPct: 7.25, cdiPct: 6.45 },
  { month: 'Set', fullMonth: 'Set/26', patrimonio: 1218340, investido: 954100, cdiBase: 107.42, carteiraPct: 8.48, cdiPct: 7.42 },
  { month: 'Out', fullMonth: 'Out/26', patrimonio: 1227920, investido: 964800, cdiBase: 108.55, carteiraPct: 9.86, cdiPct: 8.55 },
  { month: 'Nov', fullMonth: 'Nov/26', patrimonio: 1236410, investido: 974300, cdiBase: 109.68, carteiraPct: 11.14, cdiPct: 9.68 },
  { month: 'Dez', fullMonth: 'Dez/26', patrimonio: 1245830, investido: 985400, cdiBase: 110.85, carteiraPct: 12.45, cdiPct: 10.85 },
];

export const WEALTH_ALLOCATION: AllocationSlice[] = [
  { id: 'renda-fixa', label: 'Renda fixa', percentage: 45, value: 560623.5, color: '#0B1B32' },
  { id: 'fundos', label: 'Fundos', percentage: 20, value: 249166.0, color: '#2B4C7E' },
  { id: 'acoes', label: 'Ações', percentage: 15, value: 186874.5, color: '#5A78A0' },
  { id: 'fii', label: 'Fundos imobiliários', percentage: 10, value: 124583.0, color: '#B89B5E' },
  { id: 'outros', label: 'Outros ativos', percentage: 10, value: 124583.0, color: '#CBD5E1' },
];

export const PORTFOLIO_METRICS = {
  totalInvestido: 985400.0,
  rentabilidadeMesPct: 1.18,
  rentabilidadeAnoPct: 9.64,
  rentabilidade12mPct: 12.45,
  benchmarkName: 'CDI',
  benchmark12mPct: 10.85,
  alphaVsBenchmarkPp: 1.6,
};

// Exact 5 holdings requested in the prompt summing to R$ 985.400,00
export const INVESTMENT_HOLDINGS: InvestmentHolding[] = [
  {
    id: 'tesouro-selic',
    name: 'Tesouro Selic',
    assetClass: 'Renda fixa',
    institution: 'Custódia B3 · Simulada',
    liquidity: 'D+0',
    value: 150000.0,
    sharePct: 15.2,
    monthReturnPct: 1.02,
    ytdReturnPct: 9.15,
    twelveMonthReturnPct: 11.4,
  },
  {
    id: 'cdb-exemplo',
    name: 'CDB Banco Exemplo',
    assetClass: 'Renda fixa',
    institution: 'Banco Exemplo S.A.',
    liquidity: 'Venc. 2028',
    value: 230000.0,
    sharePct: 23.3,
    monthReturnPct: 1.09,
    ytdReturnPct: 9.78,
    twelveMonthReturnPct: 12.15,
  },
  {
    id: 'fundo-investimento',
    name: 'Fundo de Investimento',
    assetClass: 'Fundos',
    institution: 'Gestora Atlas · Multimercado',
    liquidity: 'D+15',
    value: 180000.0,
    sharePct: 18.3,
    monthReturnPct: 1.34,
    ytdReturnPct: 10.42,
    twelveMonthReturnPct: 13.2,
  },
  {
    id: 'acoes',
    name: 'Ações',
    assetClass: 'Ações',
    institution: 'Carteira Brasil Dividendos',
    liquidity: 'D+2',
    value: 245400.0,
    sharePct: 24.9,
    monthReturnPct: 1.65,
    ytdReturnPct: 11.2,
    twelveMonthReturnPct: 15.8,
  },
  {
    id: 'fundos-imobiliarios',
    name: 'Fundos Imobiliários',
    assetClass: 'Fundos imobiliários',
    institution: 'Carteira FIIs Logística & Renda',
    liquidity: 'D+2',
    value: 180000.0,
    sharePct: 18.3,
    monthReturnPct: -0.42,
    ytdReturnPct: 6.35,
    twelveMonthReturnPct: 8.1,
  },
];

// Exact 7 categories requested summing to R$ 9.240,00
export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  { id: 'moradia', name: 'Moradia', amount: 3650.0, previousMonthAmount: 3620.0, color: '#0B1B32' },
  { id: 'alimentacao', name: 'Alimentação', amount: 2180.0, previousMonthAmount: 1946.4, color: '#1E3A63' },
  { id: 'transporte', name: 'Transporte', amount: 1090.0, previousMonthAmount: 1120.0, color: '#4B6B94' },
  { id: 'saude', name: 'Saúde', amount: 840.0, previousMonthAmount: 840.0, color: '#B89B5E' },
  { id: 'lazer', name: 'Lazer', amount: 690.0, previousMonthAmount: 580.6, color: '#7D92AE' },
  { id: 'educacao', name: 'Educação', amount: 480.0, previousMonthAmount: 480.0, color: '#A3B2C5' },
  { id: 'outros', name: 'Outros', amount: 310.0, previousMonthAmount: 280.0, color: '#CBD5E1' },
];

export const RECENT_TRANSACTIONS: TransactionItem[] = [
  {
    id: 'tx-1',
    description: 'Remuneração Mensal · Consultoria Executiva',
    category: 'Receita principal',
    date: '05/12/2026',
    amount: 16200.0,
    type: 'entrada',
    account: 'Conta Corrente Principal',
  },
  {
    id: 'tx-2',
    description: 'Aluguel Residencial Jardins',
    category: 'Moradia',
    date: '05/12/2026',
    amount: 2950.0,
    type: 'saida',
    account: 'Débito Automático',
  },
  {
    id: 'tx-3',
    description: 'Dividendos & Proventos FIIs',
    category: 'Rendimentos',
    date: '08/12/2026',
    amount: 2300.0,
    type: 'entrada',
    account: 'Conta Investimento',
  },
  {
    id: 'tx-4',
    description: 'Mercado Orgânico & Empório',
    category: 'Alimentação',
    date: '08/12/2026',
    amount: 845.0,
    type: 'saida',
    account: 'Cartão Private',
  },
  {
    id: 'tx-5',
    description: 'Condomínio & Energia Elétrica',
    category: 'Moradia',
    date: '07/12/2026',
    amount: 700.0,
    type: 'saida',
    account: 'Débito Automático',
  },
  {
    id: 'tx-6',
    description: 'Plano de Saúde Corporativo',
    category: 'Saúde',
    date: '06/12/2026',
    amount: 840.0,
    type: 'saida',
    account: 'Débito Automático',
  },
  {
    id: 'tx-7',
    description: 'Restaurante Bistrô Paulista',
    category: 'Alimentação',
    date: '04/12/2026',
    amount: 495.0,
    type: 'saida',
    account: 'Cartão Private',
  },
  {
    id: 'tx-8',
    description: 'Combustível & Estacionamento',
    category: 'Transporte',
    date: '03/12/2026',
    amount: 620.0,
    type: 'saida',
    account: 'Cartão Private',
  },
  {
    id: 'tx-9',
    description: 'Curso Executivo de Finanças',
    category: 'Educação',
    date: '02/12/2026',
    amount: 480.0,
    type: 'saida',
    account: 'Cartão Private',
  },
];

export const RECURRING_EXPENSES: RecurringExpense[] = [
  { id: 'rec-1', name: 'Aluguel residencial', category: 'Moradia', dueDay: 'Dia 05', amount: 2950.0 },
  { id: 'rec-2', name: 'Energia elétrica', category: 'Moradia', dueDay: 'Dia 12', amount: 340.0 },
  { id: 'rec-3', name: 'Internet fibra', category: 'Moradia', dueDay: 'Dia 15', amount: 180.0 },
  { id: 'rec-4', name: 'Assinaturas digitais e streaming', category: 'Lazer', dueDay: 'Dia 20', amount: 265.0 },
];

export const FINANCIAL_GOALS: FinancialGoal[] = [
  {
    id: 'reserva',
    title: 'Reserva de emergência',
    horizon: 'Curto prazo',
    targetAmount: 50000.0,
    currentAmount: 35000.0,
    progressPct: 70,
    monthlyContribution: 2500.0,
    estimatedDeadline: 'Junho de 2027 (6 meses)',
    periodicReview: 'Revisão mensal · Aporte em Tesouro Selic',
    note: 'Equivalente a 5,4 meses do custo de vida mensal atual.',
  },
  {
    id: 'imovel',
    title: 'Comprar um imóvel',
    horizon: 'Médio prazo',
    targetAmount: 300000.0,
    currentAmount: 120000.0,
    progressPct: 40,
    monthlyContribution: 4000.0,
    estimatedDeadline: 'Dezembro de 2029 (36 meses)',
    periodicReview: 'Revisão trimestral · Alocação conservadora',
    note: 'Valor referente à entrada planejada com liquidez programada.',
  },
  {
    id: 'independencia',
    title: 'Independência financeira',
    horizon: 'Longo prazo',
    targetAmount: 2000000.0,
    currentAmount: 1245830.0,
    progressPct: 62.3,
    monthlyContribution: 6500.0,
    estimatedDeadline: 'Outubro de 2031 (~4,8 anos)',
    periodicReview: 'Revisão semestral · Carteira balanceada',
    note: 'Patrimônio necessário para gerar renda passiva equivalente ao padrão atual.',
  },
];

export const AI_INSIGHTS: AiInsight[] = [
  {
    id: 'insight-1',
    category: 'Insight 1 · Evolução patrimonial',
    title: 'Crescimento consistente acima da inflação',
    headline: 'Seu patrimônio apresentou crescimento de 8,4% nos últimos 12 meses.',
    detail:
      'O avanço líquido de R$ 96.540,00 reflete a combinação de aportes regulares e rentabilidade da carteira de 12,45% no período, superando o CDI em 1,60 ponto percentual.',
    metricLabel: '+8,4% em 12 meses',
    tone: 'positive',
    targetScreen: 'overview',
  },
  {
    id: 'insight-2',
    category: 'Insight 2 · Controle de despesas',
    title: 'Desvio relevante em gastos variáveis',
    headline: 'Você teve aumento de 12% nos gastos com alimentação neste mês.',
    detail:
      'A categoria passou de R$ 1.946,40 para R$ 2.180,00, concentrando-se em refeições fora de casa aos fins de semana. O ajuste preserva cerca de R$ 233,60 mensais.',
    metricLabel: '+12% no mês',
    tone: 'attention',
    targetScreen: 'financial',
  },
  {
    id: 'insight-3',
    category: 'Insight 3 · Organização financeira',
    title: 'Revisão de compromissos fixos',
    headline:
      'Com base nas movimentações cadastradas, existe uma oportunidade de otimizar suas despesas recorrentes.',
    detail:
      'Suas despesas recorrentes somam R$ 3.735,00/mês. Ao consolidar assinaturas digitais pouco utilizadas e revisar planos de conectividade, é possível liberar até R$ 140,00 mensais.',
    metricLabel: 'R$ 3.735,00/mês fixos',
    tone: 'neutral',
    targetScreen: 'financial',
  },
  {
    id: 'insight-4',
    category: 'Insight 4 · Planejamento',
    title: 'Aderência às metas de liquidez',
    headline:
      'Mantendo o ritmo atual de aportes, você poderá alcançar sua meta de reserva financeira dentro do prazo projetado.',
    detail:
      'Faltam R$ 15.000,00 para concluir os R$ 50.000,00 previstos. Com a capacidade de poupança atual de R$ 9.260,00/mês, há margem confortável para cumprir o cronograma.',
    metricLabel: '70% concluído',
    tone: 'positive',
    targetScreen: 'planning',
  },
];

export const INITIAL_CHAT_MESSAGES = [
  {
    id: 'msg-1',
    role: 'user' as const,
    text: 'Como está minha situação financeira neste mês?',
    timestamp: '09:40',
  },
  {
    id: 'msg-2',
    role: 'assistant' as const,
    text: 'Suas receitas foram de R$ 18.500,00 e suas despesas totalizaram R$ 9.240,00. Isso representa um saldo positivo de R$ 9.260,00. Seus gastos com alimentação merecem atenção, pois aumentaram em relação ao mês anterior.',
    timestamp: '09:40',
  },
];

export const NOTIFICATIONS_LIST = [
  {
    id: 'not-1',
    title: 'Variação de gastos em Alimentação',
    description: 'Categoria registrou alta de 12% frente ao mês anterior.',
    time: 'Hoje, 09:15',
    screen: 'financial' as ScreenId,
  },
  {
    id: 'not-2',
    title: 'Reserva de emergência em 70%',
    description: 'Faltam R$ 15.000,00 para atingir a meta de R$ 50.000,00.',
    time: 'Ontem, 18:30',
    screen: 'planning' as ScreenId,
  },
  {
    id: 'not-3',
    title: 'Proventos creditados na carteira',
    description: 'R$ 2.300,00 recebidos em dividendos e rendimentos de FIIs.',
    time: '08/12/2026',
    screen: 'investments' as ScreenId,
  },
];
