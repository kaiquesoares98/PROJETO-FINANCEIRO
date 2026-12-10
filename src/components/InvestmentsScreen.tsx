import React, { useMemo, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Info } from 'lucide-react';
import {
  INVESTMENT_HOLDINGS,
  InvestmentHolding,
  PORTFOLIO_METRICS,
  WEALTH_ALLOCATION,
  WEALTH_EVOLUTION_12M,
  formatBRL,
  formatPct,
} from '../data/wealthData';
import { PortfolioComparisonChart } from './Charts';

type AssetFilter = 'Todos' | InvestmentHolding['assetClass'];

const FILTER_OPTIONS: AssetFilter[] = [
  'Todos',
  'Renda fixa',
  'Fundos',
  'Ações',
  'Fundos imobiliários',
];

export const InvestmentsScreen: React.FC = () => {
  const [selectedClass, setSelectedClass] = useState<AssetFilter>('Todos');
  const [selectedHolding, setSelectedHolding] = useState<InvestmentHolding>(
    INVESTMENT_HOLDINGS[0]
  );

  const filteredHoldings = useMemo(() => {
    if (selectedClass === 'Todos') return INVESTMENT_HOLDINGS;
    return INVESTMENT_HOLDINGS.filter((item) => item.assetClass === selectedClass);
  }, [selectedClass]);

  const investedAllocation = WEALTH_ALLOCATION.filter((s) => s.id !== 'outros');

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-[28px] font-semibold tracking-tight text-[#0B1B32]">
            Seus investimentos
          </h1>
          <p className="mt-1 text-sm text-[#5B6472]">
            Acompanhe a composição e a evolução do seu patrimônio.
          </p>
        </div>
        <div className="text-right">
          <span className="text-xs text-[#64748B]">Referência de mercado</span>
          <p className="text-xs font-semibold text-[#0B1B32] tabular-nums">
            CDI 12 meses: {formatPct(PORTFOLIO_METRICS.benchmark12mPct)}
          </p>
        </div>
      </div>

      {/* 5 Portfolio KPIs */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-5">
          <p className="text-xs font-medium text-[#64748B]">Patrimônio investido total</p>
          <p className="mt-2 font-display text-xl font-semibold text-[#0B1B32] tabular-nums">
            {formatBRL(PORTFOLIO_METRICS.totalInvestido)}
          </p>
          <p className="mt-2 text-xs text-[#5B6472]">5 posições consolidadas</p>
        </div>

        <div className="rounded-xl border border-[#E5E7EB] bg-white p-5">
          <p className="text-xs font-medium text-[#64748B]">Rentabilidade no mês</p>
          <p className="mt-2 font-display text-xl font-semibold text-[#1F6F54] tabular-nums">
            {formatPct(PORTFOLIO_METRICS.rentabilidadeMesPct)}
          </p>
          <p className="mt-2 text-xs text-[#5B6472] tabular-nums">Dezembro de 2026</p>
        </div>

        <div className="rounded-xl border border-[#E5E7EB] bg-white p-5">
          <p className="text-xs font-medium text-[#64748B]">Rentabilidade no ano</p>
          <p className="mt-2 font-display text-xl font-semibold text-[#1F6F54] tabular-nums">
            {formatPct(PORTFOLIO_METRICS.rentabilidadeAnoPct)}
          </p>
          <p className="mt-2 text-xs text-[#5B6472] tabular-nums">Acumulado 2026</p>
        </div>

        <div className="rounded-xl border border-[#E5E7EB] bg-white p-5">
          <p className="text-xs font-medium text-[#64748B]">Últimos 12 meses</p>
          <p className="mt-2 font-display text-xl font-semibold text-[#1F6F54] tabular-nums">
            {formatPct(PORTFOLIO_METRICS.rentabilidade12mPct)}
          </p>
          <p className="mt-2 text-xs text-[#5B6472]">Retorno acumulado</p>
        </div>

        <div className="rounded-xl border border-[#E5E7EB] bg-white p-5">
          <p className="text-xs font-medium text-[#64748B]">Comparativo com CDI</p>
          <p className="mt-2 font-display text-xl font-semibold text-[#0B1B32] tabular-nums">
            +1,60 p.p.
          </p>
          <p className="mt-2 text-xs font-medium text-[#1F6F54] tabular-nums">
            114,7% do CDI no período
          </p>
        </div>
      </section>

      {/* Chart + Side Card "Análise da carteira" */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 lg:col-span-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-4 border-b border-[#F1F3F6] pb-3.5">
            <div>
              <h2 className="font-display text-base font-semibold text-[#0B1B32]">
                Evolução da carteira vs. CDI
              </h2>
              <p className="text-xs text-[#64748B]">
                Rentabilidade percentual acumulada nos últimos 12 meses
              </p>
            </div>
            <span className="text-xs font-medium text-[#1F6F54] tabular-nums">
              Desempenho superior ao índice
            </span>
          </div>
          <PortfolioComparisonChart data={WEALTH_EVOLUTION_12M} />
        </div>

        <aside className="flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-6 lg:col-span-4">
          <div>
            <div className="mb-4 flex items-center justify-between border-b border-[#F1F3F6] pb-3.5">
              <h2 className="font-display text-base font-semibold text-[#0B1B32]">
                Análise da carteira
              </h2>
              <Info className="h-4 w-4 text-[#B89B5E]" />
            </div>

            <div className="space-y-3.5 text-sm leading-relaxed text-[#475569]">
              <p>
                Sua carteira mantém equilíbrio defensivo: <strong className="font-semibold text-[#0B1B32]">38,5%</strong> dos recursos investidos estão em títulos pós-fixados de renda fixa (Tesouro Selic e CDB), assegurando previsibilidade e liquidez para o curto prazo.
              </p>
              <p>
                A exposição combinada em <strong className="font-semibold text-[#0B1B32]">Ações (24,9%)</strong> e <strong className="font-semibold text-[#0B1B32]">Fundos Imobiliários (18,3%)</strong> explica o retorno acima do CDI em 12 meses, mesmo com oscilação pontual negativa dos FIIs no mês atual.
              </p>
            </div>
          </div>

          <div className="mt-5 border-t border-[#ECEEF2] pt-4">
            <p className="text-xs font-medium text-[#0B1B32]">
              Ativo selecionado: {selectedHolding.name}
            </p>
            <p className="mt-1 text-xs text-[#64748B] tabular-nums">
              {selectedHolding.institution} · Liquidez {selectedHolding.liquidity}
            </p>
          </div>
        </aside>
      </section>

      {/* Asset Class Distribution Bar */}
      <section className="rounded-xl border border-[#E5E7EB] bg-white p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-base font-semibold text-[#0B1B32]">
              Distribuição por classe de ativos
            </h2>
            <p className="text-xs text-[#64748B]">
              Proporção no patrimônio total consolidado
            </p>
          </div>
          <span className="text-xs text-[#64748B] tabular-nums">
            Total investido: {formatBRL(PORTFOLIO_METRICS.totalInvestido)}
          </span>
        </div>

        <div className="flex h-3 w-full overflow-hidden rounded-full bg-[#ECEFF3]">
          {investedAllocation.map((slice) => (
            <div
              key={slice.id}
              style={{
                width: `${(slice.percentage / 90) * 100}%`,
                backgroundColor: slice.color,
              }}
              title={`${slice.label}: ${slice.percentage}%`}
            />
          ))}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {investedAllocation.map((slice) => (
            <div key={slice.id} className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-2 text-[#475569]">
                <span
                  className="h-2.5 w-2.5 rounded-[2px]"
                  style={{ backgroundColor: slice.color }}
                />
                {slice.label}
              </span>
              <span className="font-semibold text-[#0B1B32] tabular-nums">{slice.percentage}%</span>
            </div>
          ))}
        </div>
      </section>

      {/* Investments Table */}
      <section className="rounded-xl border border-[#E5E7EB] bg-white p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-base font-semibold text-[#0B1B32]">
              Posição detalhada dos ativos
            </h2>
            <p className="text-xs text-[#64748B]">
              Clique em uma linha para visualizar detalhes de liquidez e custódia
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#F3F5F8] p-1">
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setSelectedClass(opt)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedClass === opt
                    ? 'bg-white text-[#0B1B32] shadow-xs'
                    : 'text-[#5B6472] hover:text-[#0B1B32]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E5E7EB] text-xs font-medium text-[#64748B]">
                <th className="pb-3 pr-4">Ativo</th>
                <th className="pb-3 px-4">Classe</th>
                <th className="pb-3 px-4">Liquidez</th>
                <th className="pb-3 px-4 text-right">Participação</th>
                <th className="pb-3 px-4 text-right">No mês</th>
                <th className="pb-3 px-4 text-right">12 meses</th>
                <th className="pb-3 pl-4 text-right">Valor aplicado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F3F6]">
              {filteredHoldings.map((item) => {
                const isSelected = selectedHolding.id === item.id;
                const monthPositive = item.monthReturnPct >= 0;
                const twelvePositive = item.twelveMonthReturnPct >= 0;

                return (
                  <tr
                    key={item.id}
                    onClick={() => setSelectedHolding(item)}
                    className={`cursor-pointer transition-colors ${
                      isSelected ? 'bg-[#F7F9FC]' : 'hover:bg-[#FAFBFD]'
                    }`}
                  >
                    <td className="py-3.5 pr-4">
                      <p className="font-medium text-[#0B1B32]">{item.name}</p>
                      <p className="text-xs text-[#64748B]">{item.institution}</p>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#475569]">{item.assetClass}</td>
                    <td className="py-3.5 px-4 text-xs text-[#5B6472] tabular-nums">
                      {item.liquidity}
                    </td>
                    <td className="py-3.5 px-4 text-right text-xs text-[#475569] tabular-nums">
                      {item.sharePct.toLocaleString('pt-BR', { minimumFractionDigits: 1 })}%
                    </td>
                    <td className="py-3.5 px-4 text-right tabular-nums">
                      <span
                        className={`inline-flex items-center justify-end gap-1 text-xs font-medium ${
                          monthPositive ? 'text-[#1F6F54]' : 'text-[#B43C3C]'
                        }`}
                      >
                        {monthPositive ? (
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        ) : (
                          <ArrowDownRight className="h-3.5 w-3.5" />
                        )}
                        {formatPct(item.monthReturnPct)}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right tabular-nums">
                      <span
                        className={`inline-flex items-center justify-end gap-1 text-xs font-medium ${
                          twelvePositive ? 'text-[#1F6F54]' : 'text-[#B43C3C]'
                        }`}
                      >
                        {formatPct(item.twelveMonthReturnPct)}
                      </span>
                    </td>
                    <td className="py-3.5 pl-4 text-right font-semibold text-[#0B1B32] tabular-nums">
                      {formatBRL(item.value)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
