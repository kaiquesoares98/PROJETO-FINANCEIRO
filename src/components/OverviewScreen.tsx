import React from 'react';
import { ArrowDownRight, ArrowUpRight, ChevronRight, Sparkles } from 'lucide-react';
import {
  SUMMARY_METRICS,
  ScreenId,
  WEALTH_ALLOCATION,
  WEALTH_EVOLUTION_12M,
  formatBRL,
} from '../data/wealthData';
import { WealthDonutChart, WealthEvolutionChart } from './Charts';

interface OverviewScreenProps {
  onNavigate: (screen: ScreenId) => void;
}

export const OverviewScreen: React.FC<OverviewScreenProps> = ({ onNavigate }) => {
  const savingsRatePct = Math.round(
    (SUMMARY_METRICS.saldoMensal / SUMMARY_METRICS.receitasMes) * 100
  );

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-[28px] font-semibold tracking-tight text-[#0B1B32]">
            Bom dia, Rafael.
          </h1>
          <p className="mt-1 text-sm text-[#5B6472]">Veja como está sua vida financeira.</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('investments')}
            className="rounded-lg border border-[#D9DEE6] bg-white px-4 py-2 text-xs font-medium text-[#0B1B32] transition-colors hover:bg-[#F3F5F8] whitespace-nowrap shrink-0"
          >
            Ver investimentos
          </button>
          <button
            type="button"
            onClick={() => onNavigate('ai')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1B32] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#13294B] whitespace-nowrap shrink-0"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#C9AE74]" />
            <span>Consultar Inteligência IA</span>
          </button>
        </div>
      </div>

      {/* 5 Core Indicators */}
      <section aria-label="Indicadores patrimoniais principais" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-5">
          <p className="text-xs font-medium text-[#64748B]">Patrimônio total</p>
          <p className="mt-2 font-display text-xl font-semibold tracking-tight text-[#0B1B32] tabular-nums">
            {formatBRL(SUMMARY_METRICS.patrimonioTotal)}
          </p>
          <p className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#1F6F54] tabular-nums">
            <ArrowUpRight className="h-3.5 w-3.5" />
            <span>+8,4% em 12 meses</span>
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('investments')}
          className="rounded-xl border border-[#E5E7EB] bg-white p-5 text-left transition-colors hover:border-[#CBD5E1]"
        >
          <p className="text-xs font-medium text-[#64748B]">Investimentos</p>
          <p className="mt-2 font-display text-xl font-semibold tracking-tight text-[#0B1B32] tabular-nums">
            {formatBRL(SUMMARY_METRICS.investimentos)}
          </p>
          <p className="mt-2 text-xs text-[#5B6472] tabular-nums">
            79,1% do patrimônio total
          </p>
        </button>

        <div className="rounded-xl border border-[#E5E7EB] bg-white p-5">
          <p className="text-xs font-medium text-[#64748B]">Saldo disponível</p>
          <p className="mt-2 font-display text-xl font-semibold tracking-tight text-[#0B1B32] tabular-nums">
            {formatBRL(SUMMARY_METRICS.saldoDisponivel)}
          </p>
          <p className="mt-2 text-xs text-[#5B6472]">Conta corrente e liquidez</p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('financial')}
          className="rounded-xl border border-[#E5E7EB] bg-white p-5 text-left transition-colors hover:border-[#CBD5E1]"
        >
          <p className="text-xs font-medium text-[#64748B]">Receitas do mês</p>
          <p className="mt-2 font-display text-xl font-semibold tracking-tight text-[#0B1B32] tabular-nums">
            {formatBRL(SUMMARY_METRICS.receitasMes)}
          </p>
          <p className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#1F6F54]">
            <ArrowUpRight className="h-3.5 w-3.5" />
            <span>Entradas consolidadas</span>
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('financial')}
          className="rounded-xl border border-[#E5E7EB] bg-white p-5 text-left transition-colors hover:border-[#CBD5E1]"
        >
          <p className="text-xs font-medium text-[#64748B]">Despesas do mês</p>
          <p className="mt-2 font-display text-xl font-semibold tracking-tight text-[#0B1B32] tabular-nums">
            {formatBRL(SUMMARY_METRICS.despesasMes)}
          </p>
          <p className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#B43C3C] tabular-nums">
            <ArrowDownRight className="h-3.5 w-3.5" />
            <span>+4,2% vs. mês anterior</span>
          </p>
        </button>
      </section>

      {/* Main Chart Row: Evolution + Allocation Donut */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between gap-4 border-b border-[#F1F3F6] pb-3.5">
            <div>
              <h2 className="font-display text-base font-semibold text-[#0B1B32]">
                Evolução patrimonial
              </h2>
              <p className="text-xs text-[#64748B]">
                Trajetória consolidada dos últimos 12 meses
              </p>
            </div>
            <span className="text-xs text-[#64748B] tabular-nums">Jan – Dez 2026</span>
          </div>

          <WealthEvolutionChart data={WEALTH_EVOLUTION_12M} />
        </div>

        <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 lg:col-span-5">
          <div className="mb-5 flex items-center justify-between gap-4 border-b border-[#F1F3F6] pb-3.5">
            <div>
              <h2 className="font-display text-base font-semibold text-[#0B1B32]">
                Distribuição do patrimônio
              </h2>
              <p className="text-xs text-[#64748B]">Alocação por classe de ativos</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('investments')}
              className="text-xs font-medium text-[#0B1B32] hover:underline whitespace-nowrap"
            >
              Detalhar
            </button>
          </div>

          <WealthDonutChart
            slices={WEALTH_ALLOCATION}
            centerLabel="Total alocado"
            centerValue="100%"
          />
        </div>
      </section>

      {/* Bottom Row: Monthly Financial Snapshot + AI Intelligence Card */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Visão financeira do mês */}
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 lg:col-span-5">
          <div className="mb-5 flex items-center justify-between border-b border-[#F1F3F6] pb-3.5">
            <div>
              <h2 className="font-display text-base font-semibold text-[#0B1B32]">
                Visão financeira do mês
              </h2>
              <p className="text-xs text-[#64748B]">Fluxo de caixa consolidado em dezembro</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('financial')}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#0B1B32] hover:underline whitespace-nowrap"
            >
              <span>Abrir controle</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#5B6472]">Receitas</span>
              <span className="font-semibold text-[#0B1B32] tabular-nums">
                {formatBRL(SUMMARY_METRICS.receitasMes)}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#5B6472]">Despesas</span>
              <span className="font-semibold text-[#B43C3C] tabular-nums">
                {formatBRL(SUMMARY_METRICS.despesasMes)}
              </span>
            </div>

            {/* Clean ratio bar */}
            <div className="pt-1">
              <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[#EEF2F6]">
                <div
                  className="h-full bg-[#0B1B32]"
                  style={{ width: `${100 - savingsRatePct}%` }}
                  title="Despesas: 50%"
                />
                <div
                  className="h-full bg-[#1F6F54]"
                  style={{ width: `${savingsRatePct}%` }}
                  title="Saldo poupado: 50%"
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-[11px] text-[#64748B]">
                <span>Comprometimento: {100 - savingsRatePct}%</span>
                <span>Poupança mensal: {savingsRatePct}%</span>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#ECEEF2] pt-4">
              <span className="text-sm font-medium text-[#0B1B32]">Saldo mensal</span>
              <span className="font-display text-lg font-semibold text-[#1F6F54] tabular-nums">
                +{formatBRL(SUMMARY_METRICS.saldoMensal)}
              </span>
            </div>
          </div>
        </div>

        {/* Card de inteligência financeira */}
        <div className="flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-[#0B1B32] p-6 text-white lg:col-span-7">
          <div>
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3.5">
              <div className="flex items-center gap-2 text-xs font-medium text-[#C9AE74]">
                <Sparkles className="h-4 w-4" />
                <span>Inteligência financeira</span>
              </div>
              <span className="text-xs text-white/65">Análise patrimonial</span>
            </div>

            <h2 className="mt-5 font-display text-xl sm:text-[22px] font-semibold leading-snug text-white text-balance">
              Seu patrimônio evoluiu 8,4% nos últimos 12 meses.
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80">
              O crescimento de R$ 96.540,00 no período reflete a constância do seu saldo positivo
              mensal somada à rentabilidade de 12,45% da carteira investida. A parcela de 45% em
              renda fixa manteve a estabilidade do portfólio, enquanto ações e fundos contribuíram
              para superar o CDI em 1,60 ponto percentual.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
            <div className="flex items-center gap-5 text-xs text-white/75 tabular-nums">
              <span>Ganho em 12m: +R$ 96.540,00</span>
              <span aria-hidden="true">·</span>
              <span>Reserva atual: 70% da meta</span>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('ai')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#0B1B32] transition-colors hover:bg-[#F3F5F8] whitespace-nowrap shrink-0"
            >
              <span>Ver análise completa</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
