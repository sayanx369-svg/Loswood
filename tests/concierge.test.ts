import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  ALLOWED_CONCIERGE_ROUTES,
  buildConciergeSystemInstruction,
  normalizeConciergeMessages,
  sanitizeSuggestedAction,
} from "../src/lib/ai/concierge";

describe("Losewood Public AI Concierge", () => {
  it("normalizes and caps conversation turns safely", () => {
    const empty = normalizeConciergeMessages([]);
    assert.equal(empty.ok, false);

    const noUser = normalizeConciergeMessages([
      { role: "assistant", content: "Hello!" },
    ]);
    assert.equal(noUser.ok, false);

    const tooLong = normalizeConciergeMessages([
      { role: "user", content: "x".repeat(1700) },
    ]);
    assert.equal(tooLong.ok, false);

    const valid = normalizeConciergeMessages([
      { role: "assistant", content: "Welcome" },
      { role: "user", content: "  How much is a website?  " },
    ]);
    assert.equal(valid.ok, true);
    if (valid.ok) {
      assert.equal(valid.messages.length, 2);
      assert.equal(valid.messages[1]?.content, "How much is a website?");
    }
  });

  it("allows only known Losewood internal routes in suggested actions", () => {
    const safe = sanitizeSuggestedAction("/quote", "Estimate Quote");
    assert.deepEqual(safe, { href: "/quote", label: "Estimate Quote" });

    const fallbackLabel = sanitizeSuggestedAction("/portfolio", "");
    assert.deepEqual(fallbackLabel, {
      href: "/portfolio",
      label: ALLOWED_CONCIERGE_ROUTES.get("/portfolio"),
    });

    assert.equal(sanitizeSuggestedAction("https://evil.example", "Click"), null);
    assert.equal(sanitizeSuggestedAction("javascript:alert(1)", "XSS"), null);
    assert.equal(sanitizeSuggestedAction("/unknown-route", "Nope"), null);
  });

  it("grounds system instruction in current Losewood packages, email, social, and route", () => {
    const prompt = buildConciergeSystemInstruction("/pricing");
    assert.match(prompt, /hellolosewood@gmail\.com/);
    assert.match(prompt, /@LosewoodWeb/);
    assert.match(prompt, /https:\/\/www\.instagram\.com\/losewoodweb\//);
    assert.match(prompt, /Coming Soon/);
    assert.match(prompt, /₹999/);
    assert.match(prompt, /\/pricing/);
    assert.match(prompt, /The Ember & Oak/);
  });
});
