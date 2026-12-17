import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { hasAvoidedForm } from "./check.mjs";

describe("hasAvoidedForm", () => {
  it("matches Latin avoided forms on whole-word Latin boundaries", () => {
    assert.equal(hasAvoidedForm("many dealers in Kerala", "dealers"), true);
    assert.equal(hasAvoidedForm("for dealers.", "dealers"), true);
    assert.equal(hasAvoidedForm("dealers-മാർ", "dealers"), true);
    assert.equal(hasAvoidedForm("two outlets nearby", "outlets"), true);
    assert.equal(hasAvoidedForm("fee is Rs. 500", "Rs."), true);
  });

  it("does not false-positive inside longer Latin words or URLs", () => {
    assert.equal(hasAvoidedForm("petrol pump dealership", "dealers"), false);
    assert.equal(hasAvoidedForm("[link](https://example.com/dealers-distributors)", "dealers"), false);
    assert.equal(hasAvoidedForm("https://example.com/retail-outlets/apply", "outlets"), false);
    assert.equal(hasAvoidedForm("mail dealers@example.com for help", "dealers"), false);
    assert.equal(hasAvoidedForm("Dealer's Kavach app", "dealer's"), false);
  });

  it("keeps substring matching for native-script and mixed forms", () => {
    assert.equal(hasAvoidedForm("ఆన్లైన్లో దరఖాస్తు", "ఆన్లైన్"), true);
    assert.equal(hasAvoidedForm("tankerന്റെ അളവ്", "tankerന്റെ"), true);
    assert.equal(hasAvoidedForm("പമ്പിൽ മാത്രം", "പമ്പ്"), false);
  });
});
