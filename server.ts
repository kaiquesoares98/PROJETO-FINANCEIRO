import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '1mb' }));

const WEALTH_SYSTEM_INSTRUCTION = `Você é o assistente de inteligência patrimonial da plataforma boutique WEALTH, atendendo o cliente Rafael Mendes.
Responda sempre em português brasileiro, com tom sóbrio, analítico, claro, elegante e objetivo (máximo de 3 a 4 frases diretas, sem jargões excessivos, sem emojis e sem recomendações automáticas de compra ou venda de ativos).
Utilize sempre o padrão monetário brasileiro (ex.: R$ 1.245.830,00).

Contexto financeiro consolidado do cliente (dados simulados da conta):
- Patrimônio total: R$ 1.245.830,00 (+8,4% nos últimos 12 meses)
- Investimentos totais: R$ 985.400,00
  - Tesouro Selic: R$ 150.000,00 (+1,02% no mês | +11,40% em 12m)
  - CDB Banco Exemplo: R$ 230.000,00 (+1,09% no mês | +12,15% em 12m)
  - Fundo de Investimento: R$ 180.000,00 (+1,34% no mês | +13,20% em 12m)
  - Ações: R$ 245.400,00 (+1,65% no mês | +15,80% em 12m)
  - Fundos Imobiliários: R$ 180.000,00 (-0,42% no mês | +8,10% em 12m)
- Distribuição patrimonial: Renda fixa 45%, Fundos 20%, Ações 15%, Fundos imobiliários 10%, Outros ativos 10%.
- Rentabilidade da carteira: +1,18% no mês, +9,64% no ano, +12,45% em 12 meses (vs. CDI +10,85%).
- Saldo disponível em conta: R$ 42.830,00
- Fluxo mensal atual: Receitas de R$ 18.500,00 e Despesas de R$ 9.240,00 (saldo positivo do mês de R$ 9.260,00).
- Despesas por categoria no mês: Moradia R$ 3.650,00; Alimentação R$ 2.180,00 (+12% vs. mês anterior); Transporte R$ 1.090,00; Saúde R$ 840,00; Lazer R$ 690,00; Educação R$ 480,00; Outros R$ 310,00.
- Despesas recorrentes: Aluguel R$ 2.950,00, Energia R$ 340,00, Internet R$ 180,00, Assinaturas R$ 265,00.
- Objetivos financeiros:
  1. Reserva de emergência: R$ 35.000,00 de R$ 50.000,00 (70% concluído).
  2. Comprar um imóvel: R$ 120.000,00 de R$ 300.000,00 (40% concluído).
  3. Independência financeira: R$ 1.245.830,00 de R$ 2.000.000,00 (62,3% concluído).`;

interface ChatHistoryItem {
  role: 'user' | 'assistant';
  text: string;
}

app.post('/api/wealth-assistant', async (req, res) => {
  try {
    const { message, history } = req.body as {
      message?: string;
      history?: ChatHistoryItem[];
    };

    if (!message || typeof message !== 'string' || !message.trim()) {
      res.status(400).json({ error: 'Envie uma pergunta válida para análise.' });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(503).json({
        error: 'Assistente indisponível no momento: configure GEMINI_API_KEY nas variáveis do servidor.',
      });
      return;
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const formattedHistory = Array.isArray(history)
      ? history
          .slice(-6)
          .map((item) => `${item.role === 'user' ? 'Cliente' : 'Assistente'}: ${item.text}`)
          .join('\n')
      : '';

    const promptContent = formattedHistory
      ? `Histórico recente da conversa:\n${formattedHistory}\n\nNova pergunta do cliente:\n${message.trim()}`
      : message.trim();

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: promptContent,
      config: {
        systemInstruction: WEALTH_SYSTEM_INSTRUCTION,
      },
    });

    const replyText = response.text?.trim();
    if (!replyText) {
      res.status(502).json({ error: 'Não foi possível gerar uma resposta no momento.' });
      return;
    }

    res.json({ reply: replyText });
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : 'Erro interno ao consultar a inteligência financeira.';
    console.error('[wealth-assistant] Error:', errorMessage);
    res.status(500).json({
      error: 'Falha ao processar a análise financeira. Verifique sua chave de API ou tente novamente.',
    });
  }
});

async function startServer() {
  const PORT = Number(process.env.PORT || 3000);

  if (process.env.NODE_ENV !== 'production') {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`WEALTH server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
