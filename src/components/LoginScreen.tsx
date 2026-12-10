import React, { useState } from 'react';
import { ArrowRight, Eye, EyeOff, Lock, ShieldCheck } from 'lucide-react';
import { USER_PROFILE } from '../data/wealthData';

interface LoginScreenProps {
  onLogin: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [email, setEmail] = useState(USER_PROFILE.email);
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [recoveryMode, setRecoveryMode] = useState(false);
  const [recoverySent, setRecoverySent] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (recoveryMode) {
      setRecoverySent(true);
      return;
    }
    onLogin();
  };

  return (
    <div className="min-h-screen w-full bg-[#F7F8FA] flex items-stretch">
      {/* Left column: Refined authentication form */}
      <div className="flex w-full flex-col justify-between bg-white px-8 py-10 sm:px-14 lg:w-[52%] lg:px-20 xl:px-24">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-display text-xl font-bold tracking-[0.22em] text-[#0B1B32]">
              WEALTH
            </span>
            <span className="h-3.5 w-[1px] bg-[#D1D5DB]" aria-hidden="true" />
            <span className="text-xs font-medium text-[#64748B]">Gestão Patrimonial</span>
          </div>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-[#64748B]">
            <Lock className="h-3.5 w-3.5 text-[#B89B5E]" />
            Acesso protegido
          </span>
        </div>

        <div className="mx-auto my-12 w-full max-w-[410px]">
          <div className="mb-8">
            <h1 className="font-display text-3xl font-semibold tracking-tight text-[#0B1B32] leading-[1.2] text-balance">
              Sua vida financeira, sob uma nova perspectiva.
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-[#5B6472]">
              Patrimônio, investimentos e planejamento em um só lugar.
            </p>
          </div>

          {!recoveryMode ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="wealth-email"
                  className="mb-1.5 block text-xs font-medium text-[#334155]"
                >
                  E-mail
                </label>
                <input
                  id="wealth-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu.nome@exemplo.com.br"
                  className="w-full rounded-lg border border-[#D9DEE6] bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-[#0B1B32] placeholder:text-[#94A3B8] transition-colors focus:border-[#0B1B32] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="wealth-password"
                    className="block text-xs font-medium text-[#334155]"
                  >
                    Senha
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setRecoveryMode(true);
                      setRecoverySent(false);
                    }}
                    className="text-xs font-medium text-[#5B6472] hover:text-[#0B1B32] transition-colors"
                  >
                    Esqueci minha senha
                  </button>
                </div>
                <div className="relative">
                  <input
                    id="wealth-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Digite sua senha"
                    className="w-full rounded-lg border border-[#D9DEE6] bg-[#FAFBFD] px-3.5 py-2.5 pr-10 text-sm text-[#0B1B32] placeholder:text-[#94A3B8] transition-colors focus:border-[#0B1B32] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0B1B32]"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-[#0B1B32] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#13294B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1B32]"
              >
                <span>Entrar na plataforma</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] p-4">
                <p className="text-sm font-medium text-[#0B1B32]">Recuperação de acesso</p>
                <p className="mt-1 text-xs leading-relaxed text-[#5B6472]">
                  Informe seu e-mail cadastrado para receber as instruções de redefinição.
                </p>
              </div>
              <div>
                <label
                  htmlFor="recovery-email"
                  className="mb-1.5 block text-xs font-medium text-[#334155]"
                >
                  E-mail cadastrado
                </label>
                <input
                  id="recovery-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-[#D9DEE6] bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-[#0B1B32] focus:border-[#0B1B32] focus:bg-white focus:outline-none"
                />
              </div>
              {recoverySent && (
                <p className="rounded-md bg-[#EEF7F3] px-3 py-2 text-xs font-medium text-[#1F6F54]">
                  Instruções enviadas para {email}. Verifique sua caixa de entrada.
                </p>
              )}
              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  className="flex-1 rounded-lg bg-[#0B1B32] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#13294B]"
                >
                  Enviar instruções
                </button>
                <button
                  type="button"
                  onClick={() => setRecoveryMode(false)}
                  className="rounded-lg border border-[#D9DEE6] px-4 py-2.5 text-sm font-medium text-[#334155] hover:bg-[#F7F8FA]"
                >
                  Voltar
                </button>
              </div>
            </form>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#ECEEF2] pt-6 text-xs text-[#64748B]">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-[#1F6F54]" />
            Ambiente demonstrativo com dados fictícios
          </span>
          <span>© 2026 WEALTH</span>
        </div>
      </div>

      {/* Right column: Quiet luxury architectural visual + discrete wealth growth motif */}
      <div className="relative hidden lg:flex lg:w-[48%] flex-col justify-end overflow-hidden bg-[#0B1B32]">
        {!imgError ? (
          <img
            src={USER_PROFILE.loginVisualUrl}
            alt="Arquitetura minimalista da plataforma patrimonial WEALTH"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="absolute inset-0 h-full w-full object-cover opacity-85"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#0B1B32] via-[#13294B] to-[#081324]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#081324] via-[#0B1B32]/55 to-transparent" />

        <div className="relative z-10 p-14 xl:p-16 text-white">
          {/* Subtle hairline trajectory diagram */}
          <div className="mb-8 max-w-md rounded-xl border border-white/15 bg-[#081324]/70 p-5 backdrop-blur-sm">
            <div className="mb-3 flex items-center justify-between text-xs text-white/75">
              <span>Projeção de equilíbrio patrimonial</span>
              <span className="font-medium text-[#C9AE74] tabular-nums">+8,4% a.a.</span>
            </div>
            <svg viewBox="0 0 360 64" className="h-14 w-full" aria-hidden="true">
              <line x1="0" y1="54" x2="360" y2="54" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
              <line x1="0" y1="30" x2="360" y2="30" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
              <path
                d="M 4 50 C 75 46, 120 39, 185 30 C 245 22, 295 15, 356 8"
                fill="none"
                stroke="#C9AE74"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="356" cy="8" r="3.5" fill="#C9AE74" />
            </svg>
          </div>

          <p className="max-w-md font-display text-xl font-medium leading-snug text-white">
            Clareza patrimonial, organização financeira e inteligência aplicada às suas decisões de longo prazo.
          </p>
          <div className="mt-5 flex items-center gap-4 text-xs text-white/75">
            <span>Visão consolidada</span>
            <span aria-hidden="true">·</span>
            <span>Alocação estratégica</span>
            <span aria-hidden="true">·</span>
            <span>Assistente IA</span>
          </div>
        </div>
      </div>
    </div>
  );
};
