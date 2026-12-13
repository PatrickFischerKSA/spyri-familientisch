import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { stories, questions, topics, illustrations } from "./src/content.js";
import { people } from "./src/people.js";

const ids = stories.map((story) => story.id);
test("Jede Geschichte hat ein Bild und einen Text zu jeder Vergleichsfrage", () => {
  assert.equal(new Set(ids).size, stories.length);
  for (const id of ids) {
    assert.ok(existsSync(illustrations[id].url), id);
    assert.ok(illustrations[id].alt);
    for (const topic of topics) {
      const matches = topic.paragraphs.filter((p) => p.book === id);
      assert.equal(matches.length, 1, topic.id);
      assert.ok(matches[0].text);
    }
  }
});
test("Jede Quizantwort verweist auf eine Geschichte", () => {
  assert.ok(questions.length);
  for (const question of questions)
    assert.ok(ids.includes(question.answer), question.quote);
});
test("Die Sitzplätze sind eindeutig", () => {
  assert.deepEqual(people.map((person) => person.seat).sort(), [
    "bottom",
    "left",
    "right",
    "top",
  ]);
  assert.equal(new Set(people.map((person) => person.id)).size, 4);
});
test("Sprungziele und lokale Dateien der Startseite sind vorhanden", () => {
  const html = readFileSync("index.html", "utf8");
  for (const [, target] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (target.startsWith("#"))
      assert.ok(html.includes('id="' + target.slice(1) + '"'), target);
    if (target.startsWith("./")) assert.ok(existsSync(target), target);
  }
  assert.match(html, /<audio /);
  assert.match(html, /<main /);
});
