import { test } from "node:test";
import assert from "node:assert/strict";
import { renderIntake } from "../src/ui/intake.ts";
import { DEFAULT_STATE } from "../src/model/state.ts";

test("intake renders one checkbox per flag, checked to match state", () => {
  const html = renderIntake(DEFAULT_STATE);
  assert.equal((html.match(/data-flag=/g) ?? []).length, 8);
  assert.equal((html.match(/data-flag="[^"]+" checked/g) ?? []).length, 4);
});

test("intake names the example project in its title", () => {
  const html = renderIntake(DEFAULT_STATE);
  assert.match(html, /Project intake: Neighborhood garden guide example project/);
});

test("intake no longer explains the conditional-item rule", () => {
  const html = renderIntake(DEFAULT_STATE);
  assert.doesNotMatch(html, /conditional/i);
  assert.doesNotMatch(html, /grayed|grayed/i);
});

test("intake labels every flag with its human phrase", () => {
  const html = renderIntake(DEFAULT_STATE);
  for (const label of ["user interface", "stored data", "AI capability", "Kubernetes"]) {
    assert.match(html, new RegExp(label));
  }
});

test("intake carries the attribute subtitle under its heading", () => {
  const html = renderIntake(DEFAULT_STATE);
  assert.match(
    html,
    /<h2 id="intake-title">[^<]*<\/h2><p class="section-subtitle">Choose the project attributes that apply to update its checklist\.<\/p>(?=<fieldset>)/,
  );
});
