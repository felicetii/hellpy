const truthy = (value) => value === "true";

export function isLiveChatReady(env = process.env) {
  return (
    truthy(env.HELLPY_LIVE_CHAT_ENABLED) &&
    truthy(env.HELLPY_PROVIDER_PRODUCTION_APPROVED) &&
    truthy(env.HELLPY_DATA_PROCESSING_REVIEWED) &&
    truthy(env.HELLPY_SAFETY_REVIEW_COMPLETED) &&
    Boolean(env.HELLPY_AI_BASE_URL) &&
    Boolean(env.HELLPY_AI_API_KEY) &&
    Boolean(env.HELLPY_AI_MODEL)
  );
}

export function getPublicConfig(env = process.env) {
  return {
    product: "Hellpy",
    mode: "demo",
    liveChatEnabled: isLiveChatReady(env),
    demoNotice: "Esta é uma demonstração com respostas simuladas no navegador."
  };
}
