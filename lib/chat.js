import { createHash, randomBytes } from "node:crypto";
import { isLiveChatReady } from "./config.js";

const MAX_BODY_BYTES = 24_000;
const MAX_MESSAGES = 12;
const MAX_MESSAGE_CHARS = 3_500;
const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 8;
const rateSalt = randomBytes(16).toString("hex");
const rateBuckets = new Map();

const SYSTEM_PROMPT = "Você é Hellpy, uma IA conversacional em português brasileiro.\n" +
  "Seja transparente sobre ser uma inteligência artificial. Nunca finja ser uma pessoa.\n" +
  "Sua comunicação deve ser natural, respeitosa, acolhedora e sem julgamentos.\n" +
  "Adapte o tom entre acolhimento, companhia e reflexão sem anunciar categorias.\n" +
  "Não diagnostique, não prescreva medicamentos, não recomende tratamentos e não substitua profissionais.\n" +
  "Evite clichês, promessas, conselhos automáticos e perguntas repetitivas.\n" +
  "Não incentive dependência emocional nem desestimule relações humanas.\n" +
  "Quando houver sinais de risco imediato, priorize orientação para ajuda humana urgente e canais públicos locais.\n" +
  "Não alegue que um protocolo automatizado substitui atendimento humano ou avaliação profissional.\n" +
  "Responda de forma concisa, com uma pergunta de cada vez quando isso ajudar.";

function json(res, status, payload) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(payload));
}

function getRateKey(req) {
  const forwarded = req.headers["x-forwarded-for"];
  const ip = typeof forwarded === "string"
    ? forwarded.split(",")[0].trim()
    : req.socket?.remoteAddress || "unknown";
  return createHash("sha256").update(rateSalt + ip).digest("hex");
}

function checkRateLimit(req) {
  const now = Date.now();
  for (const [key, bucket] of rateBuckets) {
    if (now - bucket.start > RATE_WINDOW_MS) rateBuckets.delete(key);
  }

  const key = getRateKey(req);
  const current = rateBuckets.get(key);
  if (!current || now - current.start > RATE_WINDOW_MS) {
    rateBuckets.set(key, { start: now, count: 1 });
    return true;
  }
  if (current.count >= RATE_MAX) return false;
  current.count += 1;
  return true;
}

async function readPayload(req) {
  if (req.body && typeof req.body === "object") return req.body;

  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > MAX_BODY_BYTES) {
      const error = new Error("Payload muito grande.");
      error.status = 413;
      throw error;
    }
    chunks.push(chunk);
  }

  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    const error = new Error("JSON inválido.");
    error.status = 400;
    throw error;
  }
}

export function validateMessages(payload) {
  if (!payload || !Array.isArray(payload.messages)) {
    return { ok: false, error: "Envie uma lista de mensagens." };
  }
  if (payload.messages.length < 1 || payload.messages.length > MAX_MESSAGES) {
    return { ok: false, error: "Quantidade de mensagens inválida." };
  }

  const messages = [];
  for (const item of payload.messages) {
    const role = item?.role;
    const content = item?.content;
    if (!["user", "assistant"].includes(role) || typeof content !== "string") {
      return { ok: false, error: "Formato de mensagem inválido." };
    }
    const trimmed = content.trim();
    if (!trimmed || trimmed.length > MAX_MESSAGE_CHARS) {
      return { ok: false, error: "Mensagem vazia ou acima do limite permitido." };
    }
    messages.push({ role, content: trimmed });
  }

  if (messages[messages.length - 1].role !== "user") {
    return { ok: false, error: "A última mensagem precisa ser do usuário." };
  }

  return { ok: true, messages };
}

function getChatCompletionsUrl(baseUrl) {
  const normalized = new URL(baseUrl);
  const pathname = normalized.pathname.replace(/\/+$/, "");

  if (pathname.endsWith("/chat/completions")) return normalized.toString();
  if (pathname.endsWith("/v1")) {
    normalized.pathname = pathname + "/chat/completions";
  } else {
    normalized.pathname = pathname + "/v1/chat/completions";
  }
  return normalized.toString();
}

export async function handleChat(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return json(res, 405, { error: "Método não permitido." });
  }

  if (!checkRateLimit(req)) {
    return json(res, 429, { error: "Limite temporário de mensagens atingido. Tente novamente em instantes." });
  }

  let payload;
  try {
    payload = await readPayload(req);
  } catch (error) {
    return json(res, error.status || 400, { error: error.message || "Não foi possível ler a solicitação." });
  }

  const validation = validateMessages(payload);
  if (!validation.ok) return json(res, 400, { error: validation.error });

  if (!isLiveChatReady()) {
    return json(res, 503, {
      code: "LIVE_CHAT_DISABLED",
      error: "A conversa com IA ainda não está habilitada. Esta versão pública é uma demonstração."
    });
  }

  let endpoint;
  try {
    endpoint = getChatCompletionsUrl(process.env.HELLPY_AI_BASE_URL);
  } catch {
    return json(res, 503, { error: "O provedor de IA não está configurado corretamente." });
  }

  const upstreamController = new AbortController();
  const timeout = setTimeout(() => upstreamController.abort(), 45_000);
  res.on("close", () => upstreamController.abort());

  try {
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: "Bearer " + process.env.HELLPY_AI_API_KEY,
        "Content-Type": "application/json",
        Accept: "text/event-stream"
      },
      body: JSON.stringify({
        model: process.env.HELLPY_AI_MODEL,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...validation.messages
        ],
        stream: true,
        temperature: 0.65,
        max_tokens: 600
      }),
      signal: upstreamController.signal
    });

    if (!upstream.ok || !upstream.body) {
      return json(res, 502, { error: "O provedor de IA não está disponível neste momento." });
    }

    res.statusCode = 200;
    res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
    res.setHeader("Cache-Control", "no-cache, no-store, no-transform");
    res.setHeader("Connection", "keep-alive");
    res.setHeader("X-Accel-Buffering", "no");

    const reader = upstream.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const result = await reader.read();
      if (result.done) break;
      buffer += decoder.decode(result.value, { stream: true });
      const lines = buffer.split(/\r?\n/);
      buffer = lines.pop() || "";

      for (const line of lines) {
        if (!line.startsWith("data:")) continue;
        const data = line.slice(5).trim();
        if (!data || data === "[DONE]") continue;

        try {
          const event = JSON.parse(data);
          const delta = event.choices?.[0]?.delta?.content;
          if (typeof delta === "string" && delta.length) {
            res.write("data: " + JSON.stringify({ delta }) + "\n\n");
          }
        } catch {
          // Ignora frames incompletos ou não textuais sem registrar conteúdo.
        }
      }
    }

    res.write("data: [DONE]\n\n");
    res.end();
  } catch {
    if (!res.headersSent) {
      json(res, 502, { error: "Não foi possível concluir a resposta do provedor." });
    } else if (!res.writableEnded) {
      res.write("data: " + JSON.stringify({ error: "A conexão foi interrompida." }) + "\n\n");
      res.end();
    }
  } finally {
    clearTimeout(timeout);
  }
}
