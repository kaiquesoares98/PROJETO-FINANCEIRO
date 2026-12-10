import React, { useState } from 'react';
import {
  AllocationSlice,
  ExpenseCategory,
  WealthMonthPoint,
  formatBRL,
  formatBRLCompact,
  formatPct,
} from '../data/wealthData';

// Smooth cubic bezier path builder for clean financial curves
function buildSmoothPath(points: { x: number; y: number }[]): string {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const cx = (p0.x + p1.x) / 2;
    d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  return d;
}

interface WealthEvolutionChartProps {
  data: WealthMonthPoint[];
}

export const WealthEvolutionChart: React.FC<WealthEvolutionChartProps> = ({ data }) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(data.length - 1);

  const width = 680;
  const height = 248;
  const padLeft = 74;
  const padRight = 18;
  const padTop = 20;
  const padBottom = 34;

  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const minVal = 1130000;
  const maxVal = 1260000;

  const points = data.map((item, index) => {
    const x = padLeft + (index / (data.length - 1)) * plotW;
    const y = padTop + (1 - (item.patrimonio - minVal) / (maxVal - minVal)) * plotH;
    return { x, y, item };
  });

  const linePath = buildSmoothPath(points);
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${padTop + plotH} L ${points[0].x} ${padTop + plotH} Z`;

  const yTicks = [1140000, 1180000, 1220000, 1260000];
  const activePoint = hoveredIdx !== null ? points[hoveredIdx] : points[points.length - 1];

  return (
    <div className="w-full">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-4">
        <div className="flex items-baseline gap-3">
          <span className="font-display text-xl font-semibold tracking-tight text-[#0B1B32] tabular-nums">
            {formatBRL(activePoint.item.patrimonio)}
          </span>
          <span className="text-xs font-medium text-[#5B6472]">
            {activePoint.item.fullMonth}
          </span>
        </div>
        <div className="flex items-center gap-4 text-xs text-[#5B6472]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-3.5 bg-[#0B1B32]" />
            Patrimônio consolidado
          </span>
          <span className="font-medium text-[#1F6F54] tabular-nums">+8,4% em 12 meses</span>
        </div>
      </div>

      <div className="relative w-full">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label="Gráfico de evolução patrimonial nos últimos 12 meses"
        >
          <defs>
            <linearGradient id="wealthAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0B1B32" stopOpacity="0.11" />
              <stop offset="100%" stopColor="#0B1B32" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {yTicks.map((tick) => {
            const y = padTop + (1 - (tick - minVal) / (maxVal - minVal)) * plotH;
            return (
              <g key={tick}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="#E5E7EB"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                />
                <text
                  x={padLeft - 10}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-[#64748B] text-[10.5px] tabular-nums"
                >
                  {formatBRLCompact(tick)}
                </text>
              </g>
            );
          })}

          <path d={areaPath} fill="url(#wealthAreaGrad)" />
          <path
            d={linePath}
            fill="none"
            stroke="#0B1B32"
            strokeWidth="2.25"
            strokeLinecap="round"
          />

          {/* Vertical guide line on active point */}
          <line
            x1={activePoint.x}
            y1={padTop}
            x2={activePoint.x}
            y2={padTop + plotH}
            stroke="#B89B5E"
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          {points.map((pt, idx) => {
            const isActive = idx === (hoveredIdx ?? points.length - 1);
            return (
              <g key={pt.item.month}>
                <text
                  x={pt.x}
                  y={height - 10}
                  textAnchor="middle"
                  className={`text-[10.5px] ${
                    isActive ? 'fill-[#0B1B32] font-semibold' : 'fill-[#64748B]'
                  }`}
                >
                  {pt.item.month}
                </text>

                {isActive && (
                  <>
                    <circle cx={pt.x} cy={pt.y} r="7" fill="#B89B5E" fillOpacity="0.22" />
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="4"
                      fill="#0B1B32"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                  </>
                )}

                <rect
                  x={pt.x - plotW / (data.length * 2)}
                  y={padTop}
                  width={plotW / data.length}
                  height={plotH + 24}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredIdx(idx)}
                />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};

interface WealthDonutChartProps {
  slices: AllocationSlice[];
  centerLabel: string;
  centerValue: string;
}

export const WealthDonutChart: React.FC<WealthDonutChartProps> = ({
  slices,
  centerLabel,
  centerValue,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const size = 196;
  const strokeWidth = 22;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  let cumulativePct = 0;
  const activeSlice = slices.find((s) => s.id === hoveredId) ?? null;

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative flex shrink-0 items-center justify-center">
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90"
          role="img"
          aria-label="Distribuição do patrimônio por classe de ativos"
        >
          {slices.map((slice) => {
            const dashLength = (slice.percentage / 100) * circumference;
            const dashOffset = -(cumulativePct / 100) * circumference;
            cumulativePct += slice.percentage;
            const isHovered = hoveredId === slice.id;

            return (
              <circle
                key={slice.id}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={slice.color}
                strokeWidth={isHovered ? strokeWidth + 4 : strokeWidth}
                strokeDasharray={`${Math.max(dashLength - 2, 0)} ${circumference}`}
                strokeDashoffset={dashOffset}
                className="cursor-pointer transition-all duration-150"
                onMouseEnter={() => setHoveredId(slice.id)}
                onMouseLeave={() => setHoveredId(null)}
              />
            );
          })}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <span className="text-[11px] font-medium text-[#64748B]">
            {activeSlice ? activeSlice.label : centerLabel}
          </span>
          <span className="mt-0.5 font-display text-sm font-semibold text-[#0B1B32] tabular-nums">
            {activeSlice ? `${activeSlice.percentage}%` : centerValue}
          </span>
        </div>
      </div>

      <div className="w-full space-y-2.5">
        {slices.map((slice) => {
          const isHovered = hoveredId === slice.id;
          return (
            <div
              key={slice.id}
              onMouseEnter={() => setHoveredId(slice.id)}
              onMouseLeave={() => setHoveredId(null)}
              className={`flex items-center justify-between rounded-md px-2.5 py-1.5 text-sm transition-colors cursor-default ${
                isHovered ? 'bg-[#F3F5F8]' : ''
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-[2px]"
                  style={{ backgroundColor: slice.color }}
                />
                <span className="truncate text-[#1E293B] font-medium">{slice.label}</span>
              </div>
              <div className="flex items-center gap-3 shrink-0 tabular-nums">
                <span className="text-xs text-[#64748B] hidden sm:inline">
                  {formatBRL(slice.value)}
                </span>
                <span className="w-9 text-right font-semibold text-[#0B1B32]">
                  {slice.percentage}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

interface PortfolioComparisonChartProps {
  data: WealthMonthPoint[];
}

export const PortfolioComparisonChart: React.FC<PortfolioComparisonChartProps> = ({ data }) => {
  const [hoveredIdx, setHoveredIdx] = useState<number>(data.length - 1);
  const width = 680;
  const height = 228;
  const padLeft = 48;
  const padRight = 18;
  const padTop = 16;
  const padBottom = 32;

  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const maxPct = 14;
  const minPct = 0;

  const portfolioPts = data.map((item, idx) => ({
    x: padLeft + (idx / (data.length - 1)) * plotW,
    y: padTop + (1 - (item.carteiraPct - minPct) / (maxPct - minPct)) * plotH,
    item,
  }));

  const cdiPts = data.map((item, idx) => ({
    x: padLeft + (idx / (data.length - 1)) * plotW,
    y: padTop + (1 - (item.cdiPct - minPct) / (maxPct - minPct)) * plotH,
    item,
  }));

  const portfolioPath = buildSmoothPath(portfolioPts);
  const cdiPath = buildSmoothPath(cdiPts);
  const yTicks = [0, 4, 8, 12];
  const active = portfolioPts[hoveredIdx];

  return (
    <div className="w-full">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-5 text-xs">
          <div className="flex items-center gap-2">
            <span className="h-0.5 w-4 bg-[#0B1B32]" />
            <span className="font-medium text-[#0B1B32]">Carteira WEALTH</span>
            <span className="font-semibold text-[#1F6F54] tabular-nums">
              {formatPct(active.item.carteiraPct)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-0.5 w-4 border-t-2 border-dashed border-[#B89B5E]" />
            <span className="font-medium text-[#5B6472]">CDI</span>
            <span className="font-medium text-[#5B6472] tabular-nums">
              {formatPct(active.item.cdiPct)}
            </span>
          </div>
        </div>
        <span className="text-xs text-[#64748B] tabular-nums">
          Referência: {active.item.fullMonth}
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label="Comparativo de rentabilidade da carteira versus CDI nos últimos 12 meses"
      >
        {yTicks.map((tick) => {
          const y = padTop + (1 - (tick - minPct) / (maxPct - minPct)) * plotH;
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke="#E5E7EB"
                strokeDasharray="3 3"
              />
              <text
                x={padLeft - 8}
                y={y + 4}
                textAnchor="end"
                className="fill-[#64748B] text-[10.5px] tabular-nums"
              >
                {tick}%
              </text>
            </g>
          );
        })}

        <path
          d={cdiPath}
          fill="none"
          stroke="#B89B5E"
          strokeWidth="1.8"
          strokeDasharray="5 4"
          strokeLinecap="round"
        />
        <path
          d={portfolioPath}
          fill="none"
          stroke="#0B1B32"
          strokeWidth="2.25"
          strokeLinecap="round"
        />

        <line
          x1={active.x}
          y1={padTop}
          x2={active.x}
          y2={padTop + plotH}
          stroke="#CBD5E1"
          strokeWidth="1"
        />

        {portfolioPts.map((pt, idx) => {
          const isCurrent = idx === hoveredIdx;
          const cdiPt = cdiPts[idx];
          return (
            <g key={pt.item.month}>
              <text
                x={pt.x}
                y={height - 8}
                textAnchor="middle"
                className={`text-[10.5px] ${
                  isCurrent ? 'fill-[#0B1B32] font-semibold' : 'fill-[#64748B]'
                }`}
              >
                {pt.item.month}
              </text>
              {isCurrent && (
                <>
                  <circle
                    cx={cdiPt.x}
                    cy={cdiPt.y}
                    r="3.5"
                    fill="#B89B5E"
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r="4"
                    fill="#0B1B32"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                </>
              )}
              <rect
                x={pt.x - plotW / (data.length * 2)}
                y={padTop}
                width={plotW / data.length}
                height={plotH + 22}
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIdx(idx)}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

interface ExpensesBarChartProps {
  categories: ExpenseCategory[];
  totalExpenses: number;
  selectedCategory: string | null;
  onSelectCategory: (categoryName: string | null) => void;
}

export const ExpensesBarChart: React.FC<ExpensesBarChartProps> = ({
  categories,
  totalExpenses,
  selectedCategory,
  onSelectCategory,
}) => {
  const maxVal = Math.max(...categories.map((c) => c.amount));

  return (
    <div className="space-y-3">
      {categories.map((cat) => {
        const sharePct = (cat.amount / totalExpenses) * 100;
        const barWidthPct = (cat.amount / maxVal) * 100;
        const diffPct = ((cat.amount - cat.previousMonthAmount) / cat.previousMonthAmount) * 100;
        const isSelected = selectedCategory === cat.name;

        return (
          <button
            key={cat.id}
            type="button"
            onClick={() => onSelectCategory(isSelected ? null : cat.name)}
            className={`w-full rounded-lg px-3 py-2 text-left transition-colors ${
              isSelected
                ? 'bg-[#F0F3F8] ring-1 ring-[#0B1B32]/20'
                : 'hover:bg-[#F7F8FA]'
            }`}
          >
            <div className="mb-1.5 flex items-center justify-between gap-2 text-sm">
              <div className="flex items-center gap-2.5">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-[2px]"
                  style={{ backgroundColor: cat.color }}
                />
                <span className="font-medium text-[#0B1B32]">{cat.name}</span>
                <span className="text-xs text-[#64748B] tabular-nums">
                  {sharePct.toLocaleString('pt-BR', { maximumFractionDigits: 1 })}%
                </span>
              </div>
              <div className="flex items-center gap-3 tabular-nums">
                {Math.abs(diffPct) >= 1 && (
                  <span
                    className={`text-xs font-medium ${
                      diffPct > 0 ? 'text-[#B43C3C]' : 'text-[#1F6F54]'
                    }`}
                  >
                    {diffPct > 0 ? `+${Math.round(diffPct)}%` : `${Math.round(diffPct)}%`}
                  </span>
                )}
                <span className="font-semibold text-[#0B1B32]">{formatBRL(cat.amount)}</span>
              </div>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#ECEFF3]">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${barWidthPct}%`,
                  backgroundColor: cat.color,
                }}
              />
            </div>
          </button>
        );
      })}
    </div>
  );
};

interface ProjectionChartProps {
  initialPatrimony: number;
  monthlyContribution: number;
}

export const ProjectionMultiScenarioChart: React.FC<ProjectionChartProps> = ({
  initialPatrimony,
  monthlyContribution,
}) => {
  const [hoveredYear, setHoveredYear] = useState<number>(5);
  const years = [0, 1, 2, 3, 4, 5, 6, 7, 8];

  const simulateYear = (yr: number, annualRate: number, contribMultiplier: number) => {
    const monthlyRate = Math.pow(1 + annualRate, 1 / 12) - 1;
    const months = yr * 12;
    const p = initialPatrimony;
    const pmt = monthlyContribution * contribMultiplier;
    if (months === 0) return p;
    return p * Math.pow(1 + monthlyRate, months) + pmt * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
  };

  const series = years.map((yr) => ({
    year: 2026 + yr,
    conservative: simulateYear(yr, 0.068, 0.85),
    base: simulateYear(yr, 0.095, 1.0),
    accelerated: simulateYear(yr, 0.115, 1.25),
  }));

  const width = 680;
  const height = 240;
  const padLeft = 76;
  const padRight = 22;
  const padTop = 18;
  const padBottom = 32;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const minVal = 1100000;
  const maxVal = Math.max(...series.map((s) => s.accelerated)) * 1.05;

  const mapPt = (idx: number, val: number) => ({
    x: padLeft + (idx / (series.length - 1)) * plotW,
    y: padTop + (1 - (val - minVal) / (maxVal - minVal)) * plotH,
  });

  const consPath = buildSmoothPath(series.map((s, i) => mapPt(i, s.conservative)));
  const basePath = buildSmoothPath(series.map((s, i) => mapPt(i, s.base)));
  const accPath = buildSmoothPath(series.map((s, i) => mapPt(i, s.accelerated)));

  const ySteps = 4;
  const yTicks = Array.from({ length: ySteps }, (_, i) =>
    minVal + ((maxVal - minVal) * (i + 1)) / ySteps
  );

  const activeData = series[hoveredYear];
  const activeBasePt = mapPt(hoveredYear, activeData.base);

  return (
    <div className="w-full">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4 border-b border-[#ECEEF2] pb-3">
        <div className="flex flex-wrap items-center gap-5 text-xs">
          <div className="flex items-center gap-2">
            <span className="h-0.5 w-4 bg-[#B89B5E]" />
            <span className="text-[#5B6472]">Acelerado:</span>
            <span className="font-semibold text-[#0B1B32] tabular-nums">
              {formatBRLCompact(activeData.accelerated)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-0.5 w-4 bg-[#0B1B32]" />
            <span className="text-[#5B6472]">Cenário atual:</span>
            <span className="font-semibold text-[#0B1B32] tabular-nums">
              {formatBRLCompact(activeData.base)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-0.5 w-4 border-t-2 border-dashed border-[#64748B]" />
            <span className="text-[#5B6472]">Conservador:</span>
            <span className="font-semibold text-[#5B6472] tabular-nums">
              {formatBRLCompact(activeData.conservative)}
            </span>
          </div>
        </div>
        <span className="text-xs font-medium text-[#0B1B32] tabular-nums">
          Projeção em {activeData.year}
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label="Projeção patrimonial em três cenários ao longo do tempo"
      >
        {yTicks.map((tick) => {
          const y = padTop + (1 - (tick - minVal) / (maxVal - minVal)) * plotH;
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke="#E5E7EB"
                strokeDasharray="3 3"
              />
              <text
                x={padLeft - 10}
                y={y + 4}
                textAnchor="end"
                className="fill-[#64748B] text-[10.5px] tabular-nums"
              >
                {formatBRLCompact(tick)}
              </text>
            </g>
          );
        })}

        {/* Goal reference line: R$ 2.000.000,00 */}
        {2000000 < maxVal && (
          <g>
            <line
              x1={padLeft}
              y1={padTop + (1 - (2000000 - minVal) / (maxVal - minVal)) * plotH}
              x2={width - padRight}
              y2={padTop + (1 - (2000000 - minVal) / (maxVal - minVal)) * plotH}
              stroke="#1F6F54"
              strokeOpacity="0.45"
              strokeDasharray="4 4"
            />
            <text
              x={width - padRight}
              y={padTop + (1 - (2000000 - minVal) / (maxVal - minVal)) * plotH - 5}
              textAnchor="end"
              className="fill-[#1F6F54] text-[10px] font-medium"
            >
              Meta: R$ 2,00 mi
            </text>
          </g>
        )}

        <path
          d={consPath}
          fill="none"
          stroke="#94A3B8"
          strokeWidth="1.75"
          strokeDasharray="4 4"
        />
        <path d={accPath} fill="none" stroke="#B89B5E" strokeWidth="2" />
        <path d={basePath} fill="none" stroke="#0B1B32" strokeWidth="2.5" />

        <line
          x1={activeBasePt.x}
          y1={padTop}
          x2={activeBasePt.x}
          y2={padTop + plotH}
          stroke="#CBD5E1"
          strokeWidth="1"
        />

        {series.map((item, idx) => {
          const pt = mapPt(idx, item.base);
          const isCurrent = idx === hoveredYear;
          return (
            <g key={item.year}>
              <text
                x={pt.x}
                y={height - 8}
                textAnchor="middle"
                className={`text-[10.5px] tabular-nums ${
                  isCurrent ? 'fill-[#0B1B32] font-semibold' : 'fill-[#64748B]'
                }`}
              >
                {item.year}
              </text>
              {isCurrent && (
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="4.5"
                  fill="#0B1B32"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
              )}
              <rect
                x={pt.x - plotW / (series.length * 2)}
                y={padTop}
                width={plotW / series.length}
                height={plotH + 22}
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setHoveredYear(idx)}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
};
