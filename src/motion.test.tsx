import React from "react";
import test from "node:test";
import assert from "node:assert/strict";
import { renderToStaticMarkup } from "react-dom/server";
import { XMLValidator } from "fast-xml-parser";
import { Now } from "./workshop";
import { checklist } from "./checklist";
import { deskChapters, taskRow } from "./tasks";
import { hero } from "./hero.jsx";
import { leads, program, seconds, slots } from "./show/program";
import { Review } from "./activity";
import { Badge, contacts, intro } from "./keepsakes";
import { readFileSync } from "node:fs";
const cfg = JSON.parse(readFileSync("profile.json", "utf8"));
test("a saved shuffle replays an hour of unique combinations, with every story in each round", () => {
  assert.equal(slots * seconds, 3600);
  assert.deepEqual(
    program(71658)
      .slice(0, 3)
      .map((s) => s.story),
    ["pounce", "tow", "fall"],
  );
  assert.deepEqual(program(123), program(123));
  assert.notDeepEqual(program(123), program(124));
  for (const seed of [0, 123, 71658, 1200081, 0xffffffff]) {
    const reel = program(seed);
    assert.equal(reel.length, slots);
    assert.equal(new Set(reel.map((s) => JSON.stringify(s))).size, slots);
    for (let i = 0; i < slots; i += leads.length) {
      assert.deepEqual(new Set(reel.slice(i, i + leads.length).map((s) => s.story)), new Set(leads));
    }
    for (let i = 0; i < slots; i++) {
      const previous = Array.from({ length: 6 }, (_, n) => reel[(i + slots - n - 1) % slots].story);
      assert.ok(!previous.includes(reel[i].story));
    }
  }
});

test("the header embeds all its art and its scene index without scripts", () => {
  const svg = hero("A&B", 231);
  assert.equal(XMLValidator.validate(svg), true);
  assert.doesNotMatch(svg, /<script|href="(?!#)/);
  assert.match(svg, /A&amp;B/);
  for (const id of leads) {
    assert.ok(svg.includes('data-story="' + id + '"'), id);
    assert.ok(svg.includes("@keyframes show-" + id + "{"), id);
  }
  const ids = [...svg.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length);
  for (const [_, id] of svg.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(id), id);
  const meta = JSON.parse(svg.match(/<metadata id="show">(.*?)<\/metadata>/)[1]);
  assert.deepEqual(
    meta.frames,
    program(231).map((s) => s.story),
  );
});

test("different task counts line up with the same pen strokes across the wrap", () => {
  const { strokes, duration } = checklist(123);
  const a = taskRow("working", ["A", "B", "C", "D"], strokes[0], duration);
  const b = taskRow("learning", ["One", "Two", "Three", "Four", "Five", "Six"], strokes[1], duration);
  for (const [i, row] of [a, b].entries()) {
    assert.equal(row.times.length, i === 0 ? 12 : 6);
    assert.equal(row.period, duration * row.laps);
    for (const [j, time] of row.times.entries()) {
      assert.equal(time, strokes[i][j % 3] + Math.floor(j / 3) * duration);
      assert.ok(time + 3.1 < row.period);
    }
  }
  const chapters = deskChapters(strokes[0], duration, [a.laps, b.laps]);
  assert.equal(chapters.length, a.period);
  assert.equal(chapters.times.length, 12);
  assert.equal(chapters.times[0], 0);
  assert.equal(chapters.times[11], a.times[11] - 1);
  assert.ok(a.css.includes("@keyframes workingstrike"));
  assert.ok(b.css.includes("@keyframes learningcaret"));
});
test("draws both checks with staggered, repeatable timing", () => {
  const first = checklist(45).css;
  assert.equal(first, checklist(45).css);
  assert.notEqual(first, checklist(3900).css);
  for (const mark of ["check0", "check1"]) assert.ok(first.includes("@keyframes " + mark + "{"));
});
test("status text is escaped, and the desk stays script-free", () => {
  const scene = renderToStaticMarkup(<Now cfg={{ ...cfg, working: "A & B <script>" }} seed={104} />);
  assert.equal(XMLValidator.validate(scene), true);
  assert.ok(scene.includes("A &amp; B &lt;script&gt;"));
  assert.ok(!scene.includes("<script>"));
  assert.ok(scene.includes("prefers-reduced-motion"));
});
test("language and contribution bars stop after filling", () => {
  const data = JSON.parse(readFileSync("data/github.json", "utf8"));
  const svg = renderToStaticMarkup(<Review {...data} />);
  assert.match(svg, /animation:\s*grow [\d.]+s ease-out both/);
  assert.ok(!/animation:\s*(?:grow|extend)[^;}]*infinite/.test(svg));
});
test("every website has a separate link and logo", () => {
  const md = readFileSync("README.md", "utf8");
  for (const [index, [id, label, url]] of [...new Set([...contacts, ...intro])].entries()) {
    const badge = renderToStaticMarkup(<Badge id={id} label={label} index={index} />);
    assert.match(badge, /animation:letter 6s -?\d+(?:\.\d+)?s ease-in-out infinite/);
    assert.ok(
      md.includes(
        '<a href="' + url + '"><img alt="' + label + '" src="./assets/badge-' + id + '.svg" /></a>',
      ),
    );
  }
});
