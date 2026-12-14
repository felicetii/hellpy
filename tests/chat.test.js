import test from "node:test";
import assert from "node:assert/strict";
import { validateMessages } from "../lib/chat.js";

test("accepts a valid conversation ending with a user message", () => {
  const result = validateMessages({
    messages: [
      { role: "user", content: "Quero conversar." },
      { role: "assistant", content: "Claro, podemos conversar." },
      { role: "user", content: "Estou com muitos pensamentos." }
    ]
  });
  assert.equal(result.ok, true);
  assert.equal(result.messages.length, 3);
});

test("rejects invalid roles and oversized messages", () => {
  assert.equal(validateMessages({ messages: [{ role: "system", content: "x" }] }).ok, false);
  assert.equal(validateMessages({ messages: [{ role: "user", content: "x".repeat(3501) }] }).ok, false);
});

test("requires the last message to come from the user", () => {
  assert.equal(
    validateMessages({ messages: [{ role: "assistant", content: "Resposta" }] }).ok,
    false
  );
});
