/**
 * Hellpy public demo.
 * All conversation state remains in this browser tab.
 * No message is sent to a server or AI provider in demo mode.
 */
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const body = document.body;
const thread = $("#thread");
const textarea = $("#t");
const sendButton = $("#b");
const deleteButton = $("#apagar");
const dialog = $("#del");

const views = ["inicio", "conversa", "ajuda", "privacidade", "entrar", "conta"];
const messages = [];
let controller = null;
let busy = false;
let toastTimer = null;

const sendIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
const stopIcon = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2.5"/></svg>';

const demoReplies = [
  "Esta é uma demonstração do Hellpy. As respostas ainda são pré-programadas e não interpretam de verdade o que você escreveu. Estamos construindo a experiência e validando segurança e privacidade antes de conectar uma IA.",
  "Obrigado por experimentar o Hellpy. Nesta versão, a conversa é apenas ilustrativa: ela não oferece acompanhamento emocional real e não substitui o apoio de pessoas de confiança ou profissionais.",
  "A ideia do Hellpy é criar um espaço de conversa acolhedor. Esta demonstração mostra apenas a interface; a inteligência conversacional ainda não está habilitada."
];

const DemoAPI = {
  async *stream(history, signal) {
    const reply = demoReplies[(history.length - 1) % demoReplies.length];
    await wait(450, signal);
    for (const piece of reply.split(/(?<=\s)/)) {
      await wait(22, signal);
      yield piece;
    }
  }
};

function wait(milliseconds, signal) {
  return new Promise((resolve, reject) => {
    let settled = false;
    const finish = (callback, value) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      signal.removeEventListener("abort", onAbort);
      callback(value);
    };
    const onAbort = () => finish(reject, new DOMException("Operação cancelada", "AbortError"));
    const timer = setTimeout(() => finish(resolve), milliseconds);
    if (signal.aborted) onAbort();
    else signal.addEventListener("abort", onAbort, { once: true });
  });
}

function route() {
  const requested = location.hash.slice(1);
  const view = views.includes(requested) ? requested : "inicio";
  const active = view === "inicio" || view === "conversa" ? "app" : view;

  $$(".view").forEach((element) => {
    element.classList.toggle("on", element.id === `v-${active}`);
  });

  deleteButton.hidden = !(active === "app" && messages.length > 0);
  document.title = active === "app" ? "Hellpy" : `Hellpy · ${view}`;

  if (active === "app") textarea.focus({ preventScroll: true });
  else window.scrollTo(0, 0);
}

function resizeComposer() {
  textarea.style.height = "auto";
  textarea.style.height = `${Math.min(textarea.scrollHeight, 160)}px`;
}

function syncComposer() {
  sendButton.disabled = busy ? false : !textarea.value.trim();
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("on"), 2400);
}

function scrollToEnd() {
  window.scrollTo({
    top: document.documentElement.scrollHeight,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
  });
}

function nearEnd() {
  return window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 160;
}

function addMessage(kind, text = "") {
  const element = document.createElement("div");
  element.className = `m ${kind}`;
  element.textContent = text;
  thread.appendChild(element);
  return element;
}

function setBusy(value) {
  busy = value;
  sendButton.className = `go${value ? " stop" : ""}`;
  sendButton.innerHTML = value ? stopIcon : sendIcon;
  sendButton.setAttribute("aria-label", value ? "Parar resposta" : "Enviar");
  syncComposer();
}

function startConversation() {
  const composer = $("#comp");
  const oldTop = composer.getBoundingClientRect().top;
  body.classList.remove("start");
  const newTop = composer.getBoundingClientRect().top;

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    composer.animate(
      [{ transform: `translateY(${oldTop - newTop}px)` }, { transform: "none" }],
      { duration: 620, easing: "cubic-bezier(.2,.8,.2,1)" }
    );
  }

  if (location.hash !== "#conversa") {
    history.replaceState(null, "", "#conversa");
  }
}

async function generateReply() {
  const element = addMessage("h");
  const indicator = document.createElement("i");
  indicator.className = "car";
  indicator.setAttribute("aria-label", "Hellpy está escrevendo");
  element.appendChild(indicator);

  controller = new AbortController();
  setBusy(true);
  let output = "";

  try {
    for await (const chunk of DemoAPI.stream(messages, controller.signal)) {
      const shouldFollow = nearEnd();
      output += chunk;
      const span = document.createElement("span");
      span.className = "w";
      span.textContent = chunk;
      element.insertBefore(span, indicator);
      if (shouldFollow) scrollToEnd();
    }
    messages.push({ role: "assistant", content: output });
    indicator.remove();
  } catch (error) {
    if (error.name === "AbortError") {
      element.remove();
    } else {
      element.className = "m err";
      element.replaceChildren(document.createTextNode("Não foi possível concluir a demonstração. Tente novamente."));
    }
  } finally {
    controller = null;
    setBusy(false);
    textarea.focus({ preventScroll: true });
  }
}

async function sendMessage(value) {
  const content = value.trim();
  if (!content || busy) return;

  if (messages.length === 0) {
    thread.replaceChildren();
    startConversation();
  }

  messages.push({ role: "user", content });
  addMessage("u", content);
  deleteButton.hidden = false;
  scrollToEnd();
  await generateReply();
}

function clearConversation() {
  if (controller) controller.abort();
  controller = null;
  messages.length = 0;
  thread.replaceChildren();
  textarea.value = "";
  resizeComposer();
  body.classList.add("start");
  dialog.close();
  history.replaceState(null, "", "#inicio");
  route();
  showToast("Conversa apagada desta sessão.");
}

$("#f").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (busy) {
    controller?.abort();
    return;
  }

  const content = textarea.value.trim();
  if (!content) return;
  textarea.value = "";
  resizeComposer();
  syncComposer();
  sendButton.classList.remove("sent");
  void sendButton.offsetWidth;
  sendButton.classList.add("sent");
  await sendMessage(content);
});

textarea.addEventListener("input", () => {
  resizeComposer();
  syncComposer();
  $$(".sg button").forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.s.trim() === textarea.value.trim());
  });
});

textarea.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
    event.preventDefault();
    $("#f").requestSubmit();
  }
});

$$(".sg button").forEach((button) => {
  button.addEventListener("click", () => {
    textarea.value = button.dataset.s;
    resizeComposer();
    syncComposer();
    textarea.focus();
    textarea.setSelectionRange(textarea.value.length, textarea.value.length);
  });
});

deleteButton.addEventListener("click", () => dialog.showModal());
$("#dn").addEventListener("click", () => dialog.close());
$("#dy").addEventListener("click", clearConversation);

$("#tema").addEventListener("click", () => {
  const root = document.documentElement;
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const current = root.dataset.theme || (systemDark ? "dark" : "light");
  root.dataset.theme = current === "dark" ? "light" : "dark";
});

const offlineBanner = $("#ban");
function updateOnlineState() {
  offlineBanner.style.display = navigator.onLine ? "none" : "block";
}
window.addEventListener("online", updateOnlineState);
window.addEventListener("offline", updateOnlineState);
updateOnlineState();

window.addEventListener("hashchange", route);
window.addEventListener("pageshow", route);

/* Fechar, recarregar ou sair descarta todo o estado da conversa anônima. */
window.addEventListener("pagehide", () => {
  controller?.abort();
  controller = null;
  busy = false;
  messages.length = 0;
  thread.replaceChildren();
  textarea.value = "";
  body.classList.add("start");
});

route();
syncComposer();
