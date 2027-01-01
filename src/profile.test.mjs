import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { configure, recolor } from "./config.mjs";
import { activity, parseCalendar } from "./stats.mjs";

const profile = JSON.parse(readFileSync("profile.json", "utf8"));
const { repos, days } = JSON.parse(readFileSync("data/github.json", "utf8"));
test("a scheduled build keeps the saved profile", () => {
  assert.deepEqual(configure(profile, { palette: "keep", working: " " }, repos).cfg, profile);
});
test("manual choices persist on the next run", () => {
  const names = profile.featured.slice().reverse();
  const { cfg } = configure(
    profile,
    { palette: "lavender", featured: names.join(", "), stars: "1612", working: "ML & SVG" },
    repos,
  );
  assert.deepEqual(cfg, {
    ...profile,
    palette: "lavender",
    featured: names,
    stars: 1612,
    working: "ML & SVG",
  });
  assert.deepEqual(configure(cfg, {}, repos).cfg, cfg);
  assert.equal(recolor("#e7ece8", cfg.palette), "#efedf9");
});
test("Actions saves lists, while a single new headline keeps the rest of the queue", () => {
  const { cfg } = configure(profile, { working: "One | Two | Three", learning: "SVG | CSS" }, repos);
  assert.equal(cfg.working, "One");
  assert.deepEqual(cfg.workingQueue, ["Two", "Three"]);
  assert.deepEqual(cfg.learningQueue, ["CSS"]);
  assert.deepEqual(configure(cfg, { working: "First" }, repos).cfg, { ...cfg, working: "First" });
  assert.deepEqual(configure(cfg, {}, repos).cfg, cfg);
});
test("invalid overrides cannot generate broken scenes", () => {
  for (const inputs of [
    { featured: "unknown" },
    { stars: "0" },
    { streak: "NaN" },
    { working: "x".repeat(43) },
    { working: "one | | three" },
    { learning: "one | " + "x".repeat(43) },
    { working: Array(10).fill("Task").join("|") },
    { learning: "one | two\nthree" },
    { palette: "unknown" },
    { featured: Array(4).fill(profile.featured[0]).join(",") },
  ]) {
    assert.throws(() => configure(profile, inputs, repos));
  }
});
test("streaks include yesterday until the current day ends", () => {
  const check = (counts) => activity(counts.map((count) => ({ count })));
  assert.deepEqual(check([1, 2, 3, 0, 2, 0]), { total: 8, active: 4, best: 3, current: 1 });
  assert.equal(check([1, 0, 0]).current, 0);
  assert.equal(check([0, 1, 2, 5]).current, 3);
  assert.equal(days.length, 365);
});
test("public calendar associates tooltips by id and sorts days", () => {
  const html =
    '<td data-date="2026-02-02" id="contribution-day-component-1-2"></td><td data-date="2026-02-01" id="contribution-day-component-0-2"></td><tool-tip for="contribution-day-component-0-2">No contributions on Sunday</tool-tip><tool-tip for="contribution-day-component-1-2">11 contributions on Monday</tool-tip>';
  assert.deepEqual(parseCalendar(html), [
    { date: "2026-02-01", count: 0 },
    { date: "2026-02-02", count: 11 },
  ]);
});
test("the public profile form accepts a custom rickshaw sign", () => {
  assert.equal(configure(profile, { delivery: "ship it!" }, repos).cfg.delivery, "ship it!");
  assert.throws(() => configure(profile, { delivery: "far too long for the auto" }, repos));
});
