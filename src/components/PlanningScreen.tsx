import React, { useState } from 'react';
import { Calendar, CheckCircle2, Compass } from 'lucide-react';
import {
  FINANCIAL_GOALS,
  SUMMARY_METRICS,
  formatBRL,
} from '../data/wealthData';
import { ProjectionMultiScenarioChart } from './Charts';

export const PlanningScreen: React.FC = () => {
  const [monthlyContribution, setMonthlyContribution] = useState<number>(6500);
  const [selectedGoalId, setSelectedGoalId] = useState<string>(FINANCIAL_GOALS[0].id);

  const selectedGoal =
    FINANCIAL_GOALS.find((g) => g.id === selectedGoalId) ?? FINANCIAL_GOALS[0];

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-[28px] font-semibold tracking-tight text-[#0B1B32]">
            Seus objetivos
          </h1>
          <p className="mt-1 text-sm text-[#5B6472]">
            Transforme seus planos em conquistas financeiras.
          </p>
        </div>

        <div className="text-right">
          <span className="text-xs text-[#64748B]">Capacidade mensal de aporte</span>
          <p className="font-display text-sm font-semibold text-[#1F6F54] tabular-nums">
            {formatBRL(SUMMARY_METRICS.saldoMensal)} / mês
          </p>
        </div>
      </div>

      {/* 3 Goal Cards */}
      <section aria-label="Metas financeiras" className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {FINANCIAL_GOALS.map((goal) => {
          const remaining = Math.max(goal.targetAmount - goal.currentAmount, 0);
          const isSelected = goal.id === selectedGoal.id;

          return (
            <button
              key={goal.id}
              type="button"
              onClick={() => setSelectedGoalId(goal.id)}
              className={`rounded-xl border bg-white p-6 text-left transition-all ${
                isSelected
                  ? 'border-[#0B1B32] ring-1 ring-[#0B1B32]/10'
                  : 'border-[#E5E7EB] hover:border-[#CBD5E1]'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-medium text-[#B89B5E]">{goal.horizon}</span>
                  <h2 className="mt-1 font-display text-lg font-semibold text-[#0B1B32]">
                    {goal.title}
                  </h2>
                </div>
                <span className="font-display text-base font-semibold text-[#0B1B32] tabular-nums">
                  {goal.progressPct.toLocaleString('pt-BR')}%
                </span>
              </div>

              {/* Elegant Progress Bar */}
              <div className="mt-5">
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#ECEFF3]">
                  <div
                    className="h-full rounded-full bg-[#0B1B32] transition-all duration-300"
                    style={{ width: `${Math.min(goal.progressPct, 100)}%` }}
                  />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#F1F3F6] pt-4 text-xs">
                <div>
                  <span className="text-[#64748B]">Atual</span>
                  <p className="mt-0.5 font-semibold text-[#0B1B32] tabular-nums">
                    {formatBRL(goal.currentAmount)}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-[#64748B]">Meta</span>
                  <p className="mt-0.5 font-semibold text-[#0B1B32] tabular-nums">
                    {formatBRL(goal.targetAmount)}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between text-[11px] text-[#5B6472] tabular-nums">
                <span>Faltam {formatBRL(remaining)}</span>
                <span>{goal.estimatedDeadline.split(' ')[0]} {goal.estimatedDeadline.split(' ')[2]}</span>
              </div>
            </button>
          );
        })}
      </section>

      {/* Financial Projection + Planning Detail */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Multi-Scenario Projection */}
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 lg:col-span-7">
          <div className="mb-5 flex flex-wrap items-start justify-between gap-4 border-b border-[#F1F3F6] pb-4">
            <div>
              <h2 className="font-display text-base font-semibold text-[#0B1B32]">
                Projeção financeira de longo prazo
              </h2>
              <p className="text-xs text-[#64748B]">
                Simulação do patrimônio em três cenários de rentabilidade e ritmo de aporte
              </p>
            </div>
            <div className="w-full sm:w-56">
              <div className="mb-1 flex items-center justify-between text-xs">
                <span className="text-[#64748B]">Aporte mensal simulado</span>
                <span className="font-semibold text-[#0B1B32] tabular-nums">
                  {formatBRL(monthlyContribution)}
                </span>
              </div>
              <input
                type="range"
                min={2000}
                max={15000}
                step={500}
                value={monthlyContribution}
                onChange={(e) => setMonthlyContribution(Number(e.target.value))}
                aria-label="Aporte mensal simulado"
                className="h-1.5 w-full cursor-pointer accent-[#0B1B32]"
              />
            </div>
          </div>

          <ProjectionMultiScenarioChart
            initialPatrimony={SUMMARY_METRICS.patrimonioTotal}
            monthlyContribution={monthlyContribution}
          />
        </div>

        {/* Detailed Goal Planning Panel */}
        <div className="flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-6 lg:col-span-5">
          <div>
            <div className="mb-4 flex items-center justify-between border-b border-[#F1F3F6] pb-3.5">
              <div>
                <h2 className="font-display text-base font-semibold text-[#0B1B32]">
                  Plano de acompanhamento
                </h2>
                <p className="text-xs text-[#64748B]">Objetivo selecionado: {selectedGoal.title}</p>
              </div>
              <Compass className="h-4 w-4 text-[#B89B5E]" />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#F5F7FA] pb-3 text-sm">
                <span className="text-[#5B6472]">Valor necessário restante</span>
                <span className="font-semibold text-[#0B1B32] tabular-nums">
                  {formatBRL(Math.max(selectedGoal.targetAmount - selectedGoal.currentAmount, 0))}
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-[#F5F7FA] pb-3 text-sm">
                <span className="text-[#5B6472]">Prazo estimado</span>
                <span className="font-medium text-[#0B1B32] tabular-nums">
                  {selectedGoal.estimatedDeadline}
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-[#F5F7FA] pb-3 text-sm">
                <span className="text-[#5B6472]">Evolução do objetivo</span>
                <span className="font-semibold text-[#1F6F54] tabular-nums">
                  {selectedGoal.progressPct.toLocaleString('pt-BR')}% concluído
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-[#F5F7FA] pb-3 text-sm">
                <span className="text-[#5B6472]">Aporte mensal planejado</span>
                <span className="font-semibold text-[#0B1B32] tabular-nums">
                  {formatBRL(selectedGoal.monthlyContribution)}
                </span>
              </div>

              <div className="rounded-lg bg-[#F7F8FA] p-4">
                <div className="flex items-center gap-2 text-xs font-medium text-[#0B1B32]">
                  <Calendar className="h-3.5 w-3.5 text-[#B89B5E]" />
                  <span>Acompanhamento periódico</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5B6472]">
                  {selectedGoal.periodicReview}. {selectedGoal.note}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2 border-t border-[#ECEEF2] pt-4 text-xs text-[#1F6F54]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>Ritmo atual compatível com o cronograma planejado.</span>
          </div>
        </div>
      </section>
    </div>
  );
};
