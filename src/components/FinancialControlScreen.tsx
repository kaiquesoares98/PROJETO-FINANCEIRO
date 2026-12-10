import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowDownLeft,
  ArrowUpRight,
  CalendarClock,
  Plus,
  X,
} from 'lucide-react';
import {
  EXPENSE_CATEGORIES,
  RECENT_TRANSACTIONS,
  RECURRING_EXPENSES,
  SUMMARY_METRICS,
  TransactionItem,
  formatBRL,
} from '../data/wealthData';
import { ExpensesBarChart } from './Charts';

type TxFilter = 'todos' | 'entrada' | 'saida';

export const FinancialControlScreen: React.FC = () => {
  const [transactions, setTransactions] = useState<TransactionItem[]>(RECENT_TRANSACTIONS);
  const [typeFilter, setTypeFilter] = useState<TxFilter>('todos');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const [newDesc, setNewDesc] = useState('');
  const [newCategory, setNewCategory] = useState('Alimentação');
  const [newAmount, setNewAmount] = useState('');
  const [newType, setNewType] = useState<'entrada' | 'saida'>('saida');

  const filteredTransactions = useMemo(() => {
    return transactions.filter((tx) => {
      const matchesType = typeFilter === 'todos' || tx.type === typeFilter;
      const matchesCat = !selectedCategory || tx.category === selectedCategory;
      return matchesType && matchesCat;
    });
  }, [transactions, typeFilter, selectedCategory]);

  const totalRecurring = RECURRING_EXPENSES.reduce((acc, item) => acc + item.amount, 0);

  const handleAddTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseFloat(newAmount.replace(',', '.'));
    if (!newDesc.trim() || isNaN(parsedAmount) || parsedAmount <= 0) return;

    const entry: TransactionItem = {
      id: `tx-${Date.now()}`,
      description: newDesc.trim(),
      category: newCategory,
      date: '10/12/2026',
      amount: parsedAmount,
      type: newType,
      account: newType === 'entrada' ? 'Conta Corrente Principal' : 'Cartão Private',
    };

    setTransactions((prev) => [entry, ...prev]);
    setNewDesc('');
    setNewAmount('');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-[28px] font-semibold tracking-tight text-[#0B1B32]">
            Controle financeiro
          </h1>
          <p className="mt-1 text-sm text-[#5B6472]">
            Entenda para onde seu dinheiro está indo.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddForm((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1B32] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#13294B] whitespace-nowrap shrink-0"
        >
          {showAddForm ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
          <span>{showAddForm ? 'Cancelar registro' : 'Registrar movimentação'}</span>
        </button>
      </div>

      {/* Inline Add Entry Panel */}
      {showAddForm && (
        <form
          onSubmit={handleAddTransaction}
          className="rounded-xl border border-[#D9DEE6] bg-white p-5 grid grid-cols-1 gap-4 sm:grid-cols-5 items-end"
        >
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-medium text-[#475569]">Descrição</label>
            <input
              type="text"
              required
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              placeholder="Ex.: Jantar de negócios"
              className="w-full rounded-lg border border-[#D9DEE6] bg-[#FAFBFD] px-3 py-2 text-xs text-[#0B1B32] focus:border-[#0B1B32] focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-[#475569]">Categoria</label>
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              className="w-full rounded-lg border border-[#D9DEE6] bg-[#FAFBFD] px-3 py-2 text-xs text-[#0B1B32] focus:border-[#0B1B32] focus:bg-white focus:outline-none"
            >
              <option value="Moradia">Moradia</option>
              <option value="Alimentação">Alimentação</option>
              <option value="Transporte">Transporte</option>
              <option value="Saúde">Saúde</option>
              <option value="Lazer">Lazer</option>
              <option value="Educação">Educação</option>
              <option value="Outros">Outros</option>
              <option value="Receita principal">Receita principal</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-[#475569]">Tipo e valor (R$)</label>
            <div className="flex gap-2">
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value as 'entrada' | 'saida')}
                className="rounded-lg border border-[#D9DEE6] bg-[#FAFBFD] px-2 py-2 text-xs text-[#0B1B32] focus:border-[#0B1B32] focus:outline-none"
              >
                <option value="saida">Saída</option>
                <option value="entrada">Entrada</option>
              </select>
              <input
                type="number"
                step="0.01"
                min="1"
                required
                value={newAmount}
                onChange={(e) => setNewAmount(e.target.value)}
                placeholder="250,00"
                className="w-full rounded-lg border border-[#D9DEE6] bg-[#FAFBFD] px-3 py-2 text-xs text-[#0B1B32] tabular-nums focus:border-[#0B1B32] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
          <div>
            <button
              type="submit"
              className="w-full rounded-lg bg-[#0B1B32] px-4 py-2 text-xs font-medium text-white hover:bg-[#13294B]"
            >
              Adicionar
            </button>
          </div>
        </form>
      )}

      {/* 4 Monthly Summary Cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-5">
          <p className="text-xs font-medium text-[#64748B]">Total de receitas do mês</p>
          <p className="mt-2 font-display text-xl font-semibold text-[#0B1B32] tabular-nums">
            {formatBRL(SUMMARY_METRICS.receitasMes)}
          </p>
          <p className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#1F6F54]">
            <ArrowUpRight className="h-3.5 w-3.5" />
            <span>Remuneração + proventos</span>
          </p>
        </div>

        <div className="rounded-xl border border-[#E5E7EB] bg-white p-5">
          <p className="text-xs font-medium text-[#64748B]">Total de despesas do mês</p>
          <p className="mt-2 font-display text-xl font-semibold text-[#0B1B32] tabular-nums">
            {formatBRL(SUMMARY_METRICS.despesasMes)}
          </p>
          <p className="mt-2 text-xs text-[#5B6472] tabular-nums">
            50,0% da renda mensal
          </p>
        </div>

        <div className="rounded-xl border border-[#E5E7EB] bg-white p-5">
          <p className="text-xs font-medium text-[#64748B]">Saldo disponível</p>
          <p className="mt-2 font-display text-xl font-semibold text-[#0B1B32] tabular-nums">
            {formatBRL(SUMMARY_METRICS.saldoDisponivel)}
          </p>
          <p className="mt-2 text-xs font-medium text-[#1F6F54] tabular-nums">
            Resultado do mês: +{formatBRL(SUMMARY_METRICS.saldoMensal)}
          </p>
        </div>

        <div className="rounded-xl border border-[#E5E7EB] bg-white p-5">
          <p className="text-xs font-medium text-[#64748B]">Comparativo com mês anterior</p>
          <p className="mt-2 font-display text-xl font-semibold text-[#B43C3C] tabular-nums">
            +4,2%
          </p>
          <p className="mt-2 text-xs text-[#5B6472] tabular-nums">
            Novembro: {formatBRL(SUMMARY_METRICS.despesasMesAnterior)}
          </p>
        </div>
      </section>

      {/* Expenses by Category + Attention Card & Recurring Expenses */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 lg:col-span-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#F1F3F6] pb-3.5">
            <div>
              <h2 className="font-display text-base font-semibold text-[#0B1B32]">
                Despesas por categoria
              </h2>
              <p className="text-xs text-[#64748B]">
                Clique em uma categoria para filtrar as movimentações
              </p>
            </div>
            {selectedCategory && (
              <button
                type="button"
                onClick={() => setSelectedCategory(null)}
                className="text-xs font-medium text-[#0B1B32] underline"
              >
                Limpar filtro ({selectedCategory})
              </button>
            )}
          </div>

          <ExpensesBarChart
            categories={EXPENSE_CATEGORIES}
            totalExpenses={SUMMARY_METRICS.despesasMes}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </div>

        <div className="flex flex-col gap-6 lg:col-span-5">
          {/* Attention Card */}
          <div className="rounded-xl border border-[#F2DCDC] bg-[#FDF7F7] p-5">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F9E6E6] text-[#B43C3C]">
                <AlertCircle className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-medium text-[#B43C3C]">Ponto de atenção no orçamento</p>
                <p className="mt-1.5 font-display text-sm font-semibold leading-snug text-[#0B1B32]">
                  Seus gastos com alimentação aumentaram 12% em relação ao mês anterior.
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#5B6472] tabular-nums">
                  Passou de R$ 1.946,40 em novembro para R$ 2.180,00 em dezembro, representando
                  23,6% das suas despesas mensais.
                </p>
              </div>
            </div>
          </div>

          {/* Recurring Expenses Panel */}
          <div className="flex-1 rounded-xl border border-[#E5E7EB] bg-white p-6">
            <div className="mb-4 flex items-center justify-between border-b border-[#F1F3F6] pb-3.5">
              <div>
                <h2 className="font-display text-base font-semibold text-[#0B1B32]">
                  Despesas recorrentes
                </h2>
                <p className="text-xs text-[#64748B]">Compromissos mensais previstos</p>
              </div>
              <CalendarClock className="h-4 w-4 text-[#B89B5E]" />
            </div>

            <div className="divide-y divide-[#F1F3F6]">
              {RECURRING_EXPENSES.map((item) => (
                <div key={item.id} className="flex items-center justify-between py-2.5 text-sm">
                  <div>
                    <p className="font-medium text-[#0B1B32]">{item.name}</p>
                    <p className="text-xs text-[#64748B]">
                      {item.category} · Vencimento {item.dueDay}
                    </p>
                  </div>
                  <span className="font-semibold text-[#0B1B32] tabular-nums">
                    {formatBRL(item.amount)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-[#ECEEF2] pt-3 text-xs">
              <span className="font-medium text-[#5B6472]">Total recorrente mensal</span>
              <span className="font-semibold text-[#0B1B32] tabular-nums">
                {formatBRL(totalRecurring)}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Transactions List */}
      <section className="rounded-xl border border-[#E5E7EB] bg-white p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-base font-semibold text-[#0B1B32]">
              Movimentações recentes
            </h2>
            <p className="text-xs text-[#64748B]">
              Histórico consolidado de entradas e saídas
            </p>
          </div>

          <div className="flex items-center gap-1 rounded-lg bg-[#F3F5F8] p-1">
            {(
              [
                { id: 'todos', label: 'Todas' },
                { id: 'entrada', label: 'Entradas' },
                { id: 'saida', label: 'Saídas' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTypeFilter(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  typeFilter === tab.id
                    ? 'bg-white text-[#0B1B32] shadow-xs'
                    : 'text-[#5B6472] hover:text-[#0B1B32]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E5E7EB] text-xs font-medium text-[#64748B]">
                <th className="pb-3 pr-4">Descrição</th>
                <th className="pb-3 px-4">Categoria</th>
                <th className="pb-3 px-4">Data</th>
                <th className="pb-3 px-4">Tipo</th>
                <th className="pb-3 pl-4 text-right">Valor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F3F6]">
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map((tx) => {
                  const isIncome = tx.type === 'entrada';
                  return (
                    <tr key={tx.id} className="hover:bg-[#FAFBFD] transition-colors">
                      <td className="py-3.5 pr-4">
                        <p className="font-medium text-[#0B1B32]">{tx.description}</p>
                        <p className="text-xs text-[#64748B]">{tx.account}</p>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#475569]">{tx.category}</td>
                      <td className="py-3.5 px-4 text-xs text-[#5B6472] tabular-nums">{tx.date}</td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-medium ${
                            isIncome ? 'text-[#1F6F54]' : 'text-[#5B6472]'
                          }`}
                        >
                          {isIncome ? (
                            <ArrowUpRight className="h-3.5 w-3.5 text-[#1F6F54]" />
                          ) : (
                            <ArrowDownLeft className="h-3.5 w-3.5 text-[#B43C3C]" />
                          )}
                          {isIncome ? 'Entrada' : 'Saída'}
                        </span>
                      </td>
                      <td
                        className={`py-3.5 pl-4 text-right font-semibold tabular-nums ${
                          isIncome ? 'text-[#1F6F54]' : 'text-[#0B1B32]'
                        }`}
                      >
                        {isIncome ? `+ ${formatBRL(tx.amount)}` : `- ${formatBRL(tx.amount)}`}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-xs text-[#64748B]">
                    Nenhuma movimentação encontrada para os filtros selecionados.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
