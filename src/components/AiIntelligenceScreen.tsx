import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Send, Sparkles, X } from 'lucide-react';
import {
  AI_INSIGHTS,
  AiInsight,
  INITIAL_CHAT_MESSAGES,
  ScreenId,
} from '../data/wealthData';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

interface AiIntelligenceScreenProps {
  onNavigate: (screen: ScreenId) => void;
}

const SUGGESTED_PROMPTS = [
  'Qual ativo mais contribuiu nos últimos 12 meses?',
  'Em quanto tempo completo a reserva?',
  'Como reduzir despesas recorrentes?',
];

const INSIGHT_HIGHLIGHTS: Record<string, { figure: string; unit: string }> = {
  'insight-1': { figure: '+8,4%', unit: 'em 12 meses' },
  'insight-2': { figure: '+12%', unit: 'no mês atual' },
  'insight-3': { figure: 'R$ 3.735,00', unit: 'recorrentes/mês' },
  'insight-4': { figure: '70%', unit: 'da meta concluída' },
};

const TARGET_SCREEN_LABEL: Record<ScreenId, string> = {
  login: 'Tela de acesso',
  overview: 'Ir para Visão geral',
  investments: 'Ir para Investimentos',
  financial: 'Ir para Controle financeiro',
  planning: 'Ir para Planejamento',
  ai: 'Inteligência IA',
  settings: 'Configurações',
};

export const AiIntelligenceScreen: React.FC<AiIntelligenceScreenProps> = ({
  onNavigate,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_CHAT_MESSAGES);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [selectedInsight, setSelectedInsight] = useState<AiInsight | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!selectedInsight) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedInsight(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedInsight]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    const now = new Date();
    const timestamp = now.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setErrorMessage(null);
    setIsLoading(true);

    setTimeout(() => {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 40);

    try {
      const response = await fetch('/api/wealth-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: messages.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };

      if (!response.ok || !data.reply) {
        setErrorMessage(
          data.error || 'Não foi possível obter uma resposta do assistente neste momento.'
        );
        return;
      }

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        text: data.reply,
        timestamp: new Date().toLocaleTimeString('pt-BR', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
      setTimeout(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 40);
    } catch {
      setErrorMessage('Erro de conexão com o servidor de inteligência financeira.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="flex flex-col gap-3 xl:h-full xl:min-h-0">
      {/* Compact Header */}
      <div className="shrink-0 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-[26px] font-semibold tracking-tight text-[#0B1B32] leading-tight">
            Inteligência financeira
          </h1>
          <p className="mt-0.5 text-sm text-[#475569]">
            Seus dados transformados em decisões mais conscientes.
          </p>
        </div>
        <span className="text-xs font-medium text-[#475569]">
          Análise baseada nas movimentações e carteira consolidadas
        </span>
      </div>

      {/* Main 16:9 Split: 2x2 Insights Grid (Left) + Full-Height Consultor WEALTH IA (Right) */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12 xl:flex-1 xl:min-h-0">
        {/* Left: 2x2 Insight Cards */}
        <section
          aria-label="Insights financeiros"
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:col-span-7 xl:grid-rows-2 xl:h-full xl:min-h-0"
        >
          {AI_INSIGHTS.map((insight) => {
            const highlight = INSIGHT_HIGHLIGHTS[insight.id] ?? {
              figure: insight.metricLabel,
              unit: '',
            };
            const figureColor =
              insight.tone === 'positive'
                ? 'text-[#1F6F54]'
                : insight.tone === 'attention'
                ? 'text-[#B43C3C]'
                : 'text-[#0B1B32]';

            return (
              <article
                key={insight.id}
                className="flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-3.5 xl:px-4 xl:py-3.5 transition-colors hover:border-[#CBD5E1] xl:min-h-0"
              >
                <div>
                  <p className="text-xs font-medium text-[#475569]">
                    {insight.category}
                  </p>

                  {/* Prominent Metric Indicator */}
                  <div className="mt-1.5 flex flex-wrap items-baseline gap-2">
                    <span
                      className={`font-display text-[26px] xl:text-[28px] font-semibold tracking-tight leading-none tabular-nums ${figureColor}`}
                    >
                      {highlight.figure}
                    </span>
                    <span className="text-xs font-medium text-[#475569]">
                      {highlight.unit}
                    </span>
                  </div>

                  {/* Full Headline + Full Description (no line-clamp) */}
                  <h2 className="mt-1.5 font-display text-sm font-semibold leading-[1.32] text-[#0B1B32]">
                    {insight.headline}
                  </h2>

                  <p className="mt-1.5 text-[12.5px] leading-[1.4] text-[#475569]">
                    {insight.detail}
                  </p>
                </div>

                <div className="mt-2 border-t border-[#ECEEF2] pt-2 shrink-0">
                  <p className="text-xs font-medium text-[#475569] leading-snug">
                    {insight.title}
                  </p>
                  <div className="mt-0.5 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setSelectedInsight(insight)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B1B32] hover:underline whitespace-nowrap"
                    >
                      <span>Ver detalhes</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        {/* Right: Integrated Wealth Assistant Panel */}
        <section
          aria-label="Assistente financeiro integrado"
          className="flex flex-col rounded-xl border border-[#E5E7EB] bg-white overflow-hidden xl:col-span-5 xl:h-full xl:min-h-0"
        >
          {/* Assistant Header */}
          <div className="shrink-0 flex items-center justify-between border-b border-[#ECEEF2] px-5 py-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0B1B32] text-[#C9AE74]">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <h2 className="font-display text-sm font-semibold text-[#0B1B32]">
                  Consultor WEALTH IA
                </h2>
                <p className="text-xs text-[#475569]">
                  Interpretação patrimonial e apoio à decisão
                </p>
              </div>
            </div>
            <span className="text-xs font-medium text-[#475569] whitespace-nowrap">
              Contexto atualizado
            </span>
          </div>

          {/* Conversation Thread (Scrolls only here, full bubbles preserved) */}
          <div className="flex-1 min-h-[260px] xl:min-h-0 overflow-y-auto px-5 py-4 space-y-3.5">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div className="mb-1 flex items-center gap-2 text-xs text-[#475569]">
                    <span className="font-semibold text-[#0B1B32]">
                      {isUser ? 'Rafael' : 'Assistente WEALTH'}
                    </span>
                    <span className="tabular-nums">{msg.timestamp}</span>
                  </div>
                  <div
                    className={`max-w-[92%] rounded-xl px-4 py-2.5 text-[13.5px] leading-relaxed ${
                      isUser
                        ? 'bg-[#0B1B32] text-white'
                        : 'border border-[#E5E7EB] bg-[#F7F8FA] text-[#0B1B32]'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex flex-col items-start">
                <span className="mb-1 text-xs font-semibold text-[#0B1B32]">
                  Assistente WEALTH
                </span>
                <div className="rounded-xl border border-[#E5E7EB] bg-[#F7F8FA] px-4 py-2.5 text-xs text-[#475569]">
                  Analisando seus dados patrimoniais...
                </div>
              </div>
            )}

            {errorMessage && (
              <div className="rounded-lg border border-[#F2DCDC] bg-[#FDF7F7] px-3.5 py-2.5 text-xs text-[#B43C3C]">
                {errorMessage}
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Compact Suggested Prompts */}
          <div className="shrink-0 border-t border-[#F1F3F6] px-5 py-2.5 bg-[#FAFBFD]">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-medium text-[#475569]">Sugestões:</span>
              {SUGGESTED_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  disabled={isLoading}
                  onClick={() => sendMessage(prompt)}
                  className="rounded-md border border-[#D9DEE6] bg-white px-2.5 py-1 text-xs font-medium text-[#1E293B] transition-colors hover:border-[#0B1B32] hover:text-[#0B1B32] disabled:opacity-50"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="shrink-0 flex items-center gap-2 border-t border-[#ECEEF2] px-5 py-3 bg-white"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
              placeholder="Pergunte qualquer coisa sobre sua vida financeira..."
              className="flex-1 rounded-lg border border-[#D9DEE6] bg-[#FAFBFD] px-3.5 py-2 text-xs text-[#0B1B32] placeholder:text-[#64748B] focus:border-[#0B1B32] focus:bg-white focus:outline-none disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Enviar pergunta"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B1B32] text-white transition-colors hover:bg-[#13294B] disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </section>
      </div>

      {/* Insight Detail Modal */}
      {selectedInsight && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1B32]/35 p-4 backdrop-blur-[1px]"
          onClick={() => setSelectedInsight(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="insight-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-md"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#ECEEF2] pb-4">
              <div>
                <p className="text-xs font-medium text-[#475569]">
                  {selectedInsight.category}
                </p>
                <h3
                  id="insight-modal-title"
                  className="mt-1 font-display text-lg font-semibold text-[#0B1B32]"
                >
                  {selectedInsight.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedInsight(null)}
                aria-label="Fechar detalhes"
                className="rounded-lg p-1.5 text-[#475569] hover:bg-[#F3F5F8] hover:text-[#0B1B32]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5">
              <div className="flex items-baseline gap-2.5">
                <span
                  className={`font-display text-3xl font-semibold tabular-nums ${
                    selectedInsight.tone === 'positive'
                      ? 'text-[#1F6F54]'
                      : selectedInsight.tone === 'attention'
                      ? 'text-[#B43C3C]'
                      : 'text-[#0B1B32]'
                  }`}
                >
                  {INSIGHT_HIGHLIGHTS[selectedInsight.id]?.figure ?? selectedInsight.metricLabel}
                </span>
                <span className="text-sm font-medium text-[#475569]">
                  {INSIGHT_HIGHLIGHTS[selectedInsight.id]?.unit}
                </span>
              </div>

              <p className="mt-4 font-display text-base font-semibold leading-snug text-[#0B1B32]">
                {selectedInsight.headline}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#334155]">
                {selectedInsight.detail}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3 border-t border-[#ECEEF2] pt-4">
              <button
                type="button"
                onClick={() => setSelectedInsight(null)}
                className="rounded-lg border border-[#D9DEE6] px-4 py-2 text-xs font-medium text-[#334155] hover:bg-[#F7F8FA]"
              >
                Fechar
              </button>
              <button
                type="button"
                onClick={() => {
                  const target = selectedInsight.targetScreen;
                  setSelectedInsight(null);
                  onNavigate(target);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1B32] px-4 py-2 text-xs font-medium text-white hover:bg-[#13294B]"
              >
                <span>{TARGET_SCREEN_LABEL[selectedInsight.targetScreen]}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
