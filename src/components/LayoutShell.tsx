import React, { useMemo, useRef, useState } from 'react';
import {
  Bell,
  Compass,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  Settings,
  Sparkles,
  TrendingUp,
  Wallet,
  X,
} from 'lucide-react';
import {
  AI_INSIGHTS,
  FINANCIAL_GOALS,
  INVESTMENT_HOLDINGS,
  NOTIFICATIONS_LIST,
  RECENT_TRANSACTIONS,
  ScreenId,
  USER_PROFILE,
  formatBRL,
} from '../data/wealthData';

interface LayoutShellProps {
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: ScreenId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'overview', label: 'Visão geral', icon: LayoutDashboard },
  { id: 'investments', label: 'Investimentos', icon: TrendingUp },
  { id: 'financial', label: 'Controle financeiro', icon: Wallet },
  { id: 'planning', label: 'Planejamento', icon: Compass },
  { id: 'ai', label: 'Inteligência IA', icon: Sparkles },
  { id: 'settings', label: 'Configurações', icon: Settings },
];

export const LayoutShell: React.FC<LayoutShellProps> = ({
  activeScreen,
  onNavigate,
  children,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: { title: string; subtitle: string; screen: ScreenId }[] = [];

    INVESTMENT_HOLDINGS.forEach((h) => {
      if (h.name.toLowerCase().includes(q) || h.assetClass.toLowerCase().includes(q)) {
        results.push({
          title: h.name,
          subtitle: `${h.assetClass} · ${formatBRL(h.value)}`,
          screen: 'investments',
        });
      }
    });

    RECENT_TRANSACTIONS.forEach((tx) => {
      if (tx.description.toLowerCase().includes(q) || tx.category.toLowerCase().includes(q)) {
        results.push({
          title: tx.description,
          subtitle: `${tx.category} · ${formatBRL(tx.amount)}`,
          screen: 'financial',
        });
      }
    });

    FINANCIAL_GOALS.forEach((goal) => {
      if (goal.title.toLowerCase().includes(q)) {
        results.push({
          title: goal.title,
          subtitle: `Objetivo · ${goal.progressPct}% concluído`,
          screen: 'planning',
        });
      }
    });

    AI_INSIGHTS.forEach((ins) => {
      if (ins.headline.toLowerCase().includes(q) || ins.title.toLowerCase().includes(q)) {
        results.push({
          title: ins.title,
          subtitle: 'Insight de Inteligência Financeira',
          screen: 'ai',
        });
      }
    });

    return results.slice(0, 6);
  }, [searchQuery]);

  const handleSelectNav = (id: ScreenId) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    setNotificationsOpen(false);
    setProfileOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#0B1B32] flex">
      {/* Fixed Left Sidebar (Desktop) */}
      <aside className="hidden lg:flex lg:w-[248px] lg:shrink-0 lg:flex-col lg:justify-between border-r border-[#E5E7EB] bg-white px-5 py-7 sticky top-0 h-screen">
        <div>
          {/* Wordmark */}
          <div className="mb-9 px-3 flex items-center justify-between">
            <button
              type="button"
              onClick={() => handleSelectNav('overview')}
              className="font-display text-lg font-bold tracking-[0.22em] text-[#0B1B32] text-left focus:outline-none"
            >
              WEALTH
            </button>
            <span className="h-1.5 w-1.5 rounded-full bg-[#B89B5E]" aria-hidden="true" />
          </div>

          {/* Navigation Items */}
          <nav aria-label="Navegação principal" className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeScreen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectNav(item.id)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-[#0B1B32] text-white'
                      : 'text-[#475569] hover:bg-[#F3F5F8] hover:text-[#0B1B32]'
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? 'text-[#C9AE74]' : 'text-[#64748B]'
                    }`}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Client Summary + Switch to Login Screen */}
        <div className="border-t border-[#ECEEF2] pt-5 space-y-3">
          <div className="px-3">
            <p className="text-xs font-medium text-[#0B1B32]">{USER_PROFILE.fullName}</p>
            <p className="text-[11px] text-[#64748B]">{USER_PROFILE.tier}</p>
          </div>
          <button
            type="button"
            onClick={() => handleSelectNav('login')}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-[#5B6472] transition-colors hover:bg-[#F3F5F8] hover:text-[#0B1B32]"
          >
            <LogOut className="h-3.5 w-3.5 shrink-0" />
            <span>Sair / Tela de acesso</span>
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#0B1B32]/30 backdrop-blur-[1px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 flex w-[260px] flex-col justify-between bg-white px-5 py-6 shadow-lg">
            <div>
              <div className="mb-8 flex items-center justify-between px-2">
                <span className="font-display text-lg font-bold tracking-[0.22em] text-[#0B1B32]">
                  WEALTH
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-md p-1 text-[#64748B] hover:text-[#0B1B32]"
                  aria-label="Fechar menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="space-y-1">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeScreen === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectNav(item.id)}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#0B1B32] text-white'
                          : 'text-[#475569] hover:bg-[#F3F5F8]'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
            <button
              type="button"
              onClick={() => handleSelectNav('login')}
              className="flex w-full items-center gap-2.5 rounded-lg border-t border-[#ECEEF2] px-3 pt-4 text-xs font-medium text-[#5B6472] hover:text-[#0B1B32]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sair / Tela de acesso</span>
            </button>
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[#E5E7EB] bg-white/95 px-5 backdrop-blur-sm sm:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-lg p-2 text-[#475569] hover:bg-[#F3F5F8] lg:hidden"
              aria-label="Abrir navegação"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="hidden sm:flex items-center gap-2.5 text-xs text-[#64748B] whitespace-nowrap">
              <span className="font-medium text-[#0B1B32]">Olá, {USER_PROFILE.firstName}</span>
              <span aria-hidden="true">·</span>
              <span>{USER_PROFILE.lastUpdated}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            {/* Search Field */}
            <div className="relative w-48 sm:w-64 md:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#64748B]" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onFocus={() => setSearchOpen(true)}
                onBlur={() => setTimeout(() => setSearchOpen(false), 180)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchOpen(true);
                }}
                placeholder="Buscar ativo, gasto ou meta..."
                className="w-full rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] py-1.5 pl-8 pr-3 text-xs text-[#0B1B32] placeholder:text-[#94A3B8] transition-colors focus:border-[#0B1B32] focus:bg-white focus:outline-none"
              />
              {searchOpen && searchQuery.trim() && (
                <div className="absolute left-0 right-0 top-full z-40 mt-1.5 rounded-lg border border-[#E5E7EB] bg-white py-1.5 shadow-sm">
                  {searchResults.length > 0 ? (
                    searchResults.map((res, idx) => (
                      <button
                        key={`${res.title}-${idx}`}
                        type="button"
                        onMouseDown={() => {
                          handleSelectNav(res.screen);
                          setSearchQuery('');
                        }}
                        className="flex w-full flex-col px-3 py-2 text-left hover:bg-[#F7F8FA]"
                      >
                        <span className="text-xs font-medium text-[#0B1B32]">{res.title}</span>
                        <span className="text-[11px] text-[#64748B]">{res.subtitle}</span>
                      </button>
                    ))
                  ) : (
                    <div className="px-3 py-2 text-xs text-[#64748B]">
                      Nenhum registro encontrado para &ldquo;{searchQuery}&rdquo;.
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Notifications */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotificationsOpen((prev) => !prev);
                  setProfileOpen(false);
                }}
                aria-label="Notificações"
                className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#475569] transition-colors hover:bg-[#F7F8FA] hover:text-[#0B1B32]"
              >
                <Bell className="h-4 w-4" />
                <span className="sr-only">3 notificações</span>
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 top-full z-40 mt-2 w-80 rounded-xl border border-[#E5E7EB] bg-white p-3 shadow-sm">
                  <div className="mb-2 flex items-center justify-between px-1">
                    <span className="text-xs font-semibold text-[#0B1B32]">Notificações</span>
                    <span className="text-[11px] text-[#64748B]">3 recentes</span>
                  </div>
                  <div className="divide-y divide-[#F1F3F6]">
                    {NOTIFICATIONS_LIST.map((not) => (
                      <button
                        key={not.id}
                        type="button"
                        onClick={() => handleSelectNav(not.screen)}
                        className="w-full py-2.5 px-1 text-left hover:bg-[#F7F8FA] rounded-md transition-colors"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-medium text-[#0B1B32]">{not.title}</span>
                          <span className="text-[10px] text-[#64748B] shrink-0">{not.time}</span>
                        </div>
                        <p className="mt-0.5 text-[11px] text-[#5B6472] leading-snug">
                          {not.description}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* User Profile */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen((prev) => !prev);
                  setNotificationsOpen(false);
                }}
                className="flex items-center gap-2.5 rounded-lg border border-[#E5E7EB] bg-white py-1 pl-1.5 pr-2.5 transition-colors hover:bg-[#F7F8FA]"
              >
                {!avatarError ? (
                  <img
                    src={USER_PROFILE.avatarUrl}
                    alt={USER_PROFILE.fullName}
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarError(true)}
                    className="h-7 w-7 rounded-md object-cover"
                  />
                ) : (
                  <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#0B1B32] text-xs font-semibold text-white">
                    RM
                  </div>
                )}
                <div className="hidden md:block text-left">
                  <p className="text-xs font-medium text-[#0B1B32] leading-none">
                    {USER_PROFILE.fullName}
                  </p>
                  <p className="mt-0.5 text-[10.5px] text-[#64748B] leading-none">
                    {USER_PROFILE.tier}
                  </p>
                </div>
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-full z-40 mt-2 w-56 rounded-xl border border-[#E5E7EB] bg-white p-1.5 shadow-sm">
                  <div className="border-b border-[#ECEEF2] px-3 py-2">
                    <p className="text-xs font-medium text-[#0B1B32]">{USER_PROFILE.fullName}</p>
                    <p className="text-[11px] text-[#64748B] truncate">{USER_PROFILE.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSelectNav('settings')}
                    className="mt-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-[#334155] hover:bg-[#F7F8FA]"
                  >
                    <Settings className="h-3.5 w-3.5" />
                    <span>Configurações da conta</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectNav('login')}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-[#334155] hover:bg-[#F7F8FA]"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Visualizar tela de acesso</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Viewport */}
        <main
          className={`mx-auto w-full max-w-[1280px] flex-1 px-5 py-7 sm:px-8 lg:px-10 ${
            activeScreen === 'ai'
              ? 'xl:px-7 xl:py-4 xl:h-[calc(100vh-4rem)] xl:overflow-hidden flex flex-col'
              : 'lg:py-8'
          }`}
        >
          {children}
        </main>
      </div>
    </div>
  );
};
