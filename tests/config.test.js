import test from "node:test";
import assert from "node:assert/strict";
import { getPublicConfig, isLiveChatReady } from "../lib/config.js";

test("live chat stays disabled without explicit production approvals", () => {
  assert.equal(isLiveChatReady({}), false);
  assert.equal(getPublicConfig({}).liveChatEnabled, false);
});

test("live chat requires all approvals and provider credentials", () => {
  const approved = {
    HELLPY_LIVE_CHAT_ENABLED: "true",
    HELLPY_PROVIDER_PRODUCTION_APPROVED: "true",
    HELLPY_DATA_PROCESSING_REVIEWED: "true",
    HELLPY_SAFETY_REVIEW_COMPLETED: "true",
    HELLPY_AI_BASE_URL: "https://provider.example",
    HELLPY_AI_API_KEY: "test-key",
    HELLPY_AI_MODEL: "test/model"
  };
  assert.equal(isLiveChatReady(approved), true);
  assert.equal(isLiveChatReady({ ...approved, HELLPY_SAFETY_REVIEW_COMPLETED: "false" }), false);
  assert.equal(isLiveChatReady({ ...approved, HELLPY_AI_API_KEY: "" }), false);
});
