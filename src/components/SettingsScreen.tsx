import React, { useState } from 'react';
import { Check, Lock, LogOut, ShieldCheck } from 'lucide-react';
import { ScreenId, USER_PROFILE } from '../data/wealthData';

interface SettingsScreenProps {
  onNavigate: (screen: ScreenId) => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({ onNavigate }) => {
  const [name, setName] = useState(USER_PROFILE.fullName);
  const [email, setEmail] = useState(USER_PROFILE.email);
  const [investorProfile, setInvestorProfile] = useState('Moderado · Longo prazo');
  const [alertsEnabled, setAlertsEnabled] = useState(true);
  const [monthlyReportEnabled, setMonthlyReportEnabled] = useState(true);
  const [savedNotice, setSavedNotice] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-[28px] font-semibold tracking-tight text-[#0B1B32]">
            Configurações
          </h1>
          <p className="mt-1 text-sm text-[#5B6472]">
            Preferências da conta, conexões simuladas e controles de privacidade.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('login')}
          className="inline-flex items-center gap-2 rounded-lg border border-[#D9DEE6] bg-white px-4 py-2 text-xs font-medium text-[#0B1B32] hover:bg-[#F3F5F8] whitespace-nowrap"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Visualizar tela de acesso</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Profile Form */}
        <form
          onSubmit={handleSave}
          className="rounded-xl border border-[#E5E7EB] bg-white p-6 space-y-5 lg:col-span-7"
        >
          <div className="flex items-center gap-4 border-b border-[#F1F3F6] pb-5">
            {!avatarError ? (
              <img
                src={USER_PROFILE.avatarUrl}
                alt={USER_PROFILE.fullName}
                referrerPolicy="no-referrer"
                onError={() => setAvatarError(true)}
                className="h-14 w-14 rounded-xl object-cover"
              />
            ) : (
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#0B1B32] text-sm font-semibold text-white">
                RM
              </div>
            )}
            <div>
              <h2 className="font-display text-base font-semibold text-[#0B1B32]">{name}</h2>
              <p className="text-xs text-[#64748B]">
                {USER_PROFILE.tier} · {USER_PROFILE.advisor}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#334155]">
                Nome completo
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-[#D9DEE6] bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-[#0B1B32] focus:border-[#0B1B32] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#334155]">E-mail</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-[#D9DEE6] bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-[#0B1B32] focus:border-[#0B1B32] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#334155]">
              Perfil de alocação
            </label>
            <select
              value={investorProfile}
              onChange={(e) => setInvestorProfile(e.target.value)}
              className="w-full rounded-lg border border-[#D9DEE6] bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-[#0B1B32] focus:border-[#0B1B32] focus:bg-white focus:outline-none"
            >
              <option value="Conservador · Preservação">Conservador · Preservação</option>
              <option value="Moderado · Longo prazo">Moderado · Longo prazo</option>
              <option value="Arrojado · Crescimento">Arrojado · Crescimento</option>
            </select>
          </div>

          <div className="space-y-3 border-t border-[#F1F3F6] pt-4">
            <label className="flex items-center justify-between gap-4 cursor-pointer">
              <div>
                <p className="text-sm font-medium text-[#0B1B32]">Alertas de variação de gastos</p>
                <p className="text-xs text-[#64748B]">
                  Notificar quando alguma categoria superar a média mensal em mais de 10%.
                </p>
              </div>
              <input
                type="checkbox"
                checked={alertsEnabled}
                onChange={(e) => setAlertsEnabled(e.target.checked)}
                className="h-4 w-4 accent-[#0B1B32]"
              />
            </label>

            <label className="flex items-center justify-between gap-4 cursor-pointer">
              <div>
                <p className="text-sm font-medium text-[#0B1B32]">Resumo patrimonial mensal</p>
                <p className="text-xs text-[#64748B]">
                  Relatório consolidado enviado ao final de cada mês.
                </p>
              </div>
              <input
                type="checkbox"
                checked={monthlyReportEnabled}
                onChange={(e) => setMonthlyReportEnabled(e.target.checked)}
                className="h-4 w-4 accent-[#0B1B32]"
              />
            </label>
          </div>

          <div className="flex items-center justify-between border-t border-[#ECEEF2] pt-4">
            {savedNotice ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1F6F54]">
                <Check className="h-4 w-4" />
                Preferências atualizadas.
              </span>
            ) : (
              <span className="text-xs text-[#64748B]">Dados simulados para apresentação</span>
            )}
            <button
              type="submit"
              className="rounded-lg bg-[#0B1B32] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#13294B]"
            >
              Salvar alterações
            </button>
          </div>
        </form>

        {/* Simulated Institutions & Security */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-xl border border-[#E5E7EB] bg-white p-6">
            <h2 className="font-display text-base font-semibold text-[#0B1B32]">
              Contas consolidadas (Ambiente simulado)
            </h2>
            <p className="mt-1 text-xs text-[#64748B]">
              Instituições fictícias utilizadas para demonstração da plataforma.
            </p>

            <div className="mt-4 divide-y divide-[#F1F3F6]">
              {[
                { name: 'Banco Exemplo S.A.', type: 'Conta corrente e CDB', sync: 'Sincronizado hoje' },
                { name: 'Custódia B3 · Simulada', type: 'Tesouro, Ações e FIIs', sync: 'Sincronizado hoje' },
                { name: 'Gestora Atlas · Simulada', type: 'Fundos multimercado', sync: 'Sincronizado hoje' },
              ].map((inst) => (
                <div key={inst.name} className="flex items-center justify-between py-3 text-xs">
                  <div>
                    <p className="font-medium text-[#0B1B32]">{inst.name}</p>
                    <p className="text-[#64748B]">{inst.type}</p>
                  </div>
                  <span className="font-medium text-[#1F6F54]">{inst.sync}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[#E5E7EB] bg-white p-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#0B1B32]">
              <ShieldCheck className="h-4 w-4 text-[#1F6F54]" />
              <span>Segurança e governança de dados</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#5B6472]">
              As informações financeiras exibidas nesta demonstração são integralmente fictícias,
              criadas para apresentar a experiência WEALTH de gestão patrimonial com inteligência artificial.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-[#64748B]">
              <Lock className="h-3.5 w-3.5 text-[#B89B5E]" />
              <span>Autenticação em duas etapas ativa</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
