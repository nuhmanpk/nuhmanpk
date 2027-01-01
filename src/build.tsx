import React from "react";
import { randomInt } from "node:crypto";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { XMLValidator } from "fast-xml-parser";
import { refresh } from "./stats.mjs";
import { hero } from "./hero.jsx";
import { Now, Projects, Toolbox } from "./workshop";
import { City, Review, Goals } from "./activity";
import { contacts, intro, Badge, Achievements } from "./keepsakes";
import { Coast } from "./coast";
import { configure, recolor } from "./config.mjs";

const read = (name) => readFileSync(name, "utf8");
// Save the shuffle alongside the stats so an offline build replays the same show.
const data = process.argv.includes("--refresh")
  ? { ...(await refresh()), sceneSeed: randomInt(2 ** 32) }
  : JSON.parse(read("data/github.json"));
const inputs = JSON.parse(process.env.PROFILE_INPUTS || "{}") ?? {};
const { cfg, featured } = configure(JSON.parse(read("profile.json")), inputs, data.repos);
const seed =
  Number(data.days.at(-1).date.replaceAll("-", "")) + data.days.reduce((n, d) => n + d.count, 0) * 733;
const scenes = {
  crew: hero(cfg.delivery, data.sceneSeed ?? seed),
  desk: <Now cfg={cfg} seed={seed} />,
  shipping: <Projects featured={featured} />,
  toolbox: <Toolbox />,
  backwaters: <City days={data.days} />,
  review: <Review {...data} />,
  goals: <Goals data={data} cfg={cfg} />,
  awards: <Achievements data={data} />,
  post: <Coast />,
  ...Object.fromEntries(
    [...new Set([...contacts, ...intro])].map(([id, label], index) => [
      "badge-" + id,
      <Badge id={id} label={label} index={index} />,
    ]),
  ),
};
const results: Record<string, string> = {};
for (const [name, scene] of Object.entries(scenes)) {
  const svg = recolor(typeof scene === "string" ? scene : renderToStaticMarkup(scene), cfg.palette);
  const check = XMLValidator.validate(svg);
  if (check !== true || /<script|="(NaN|undefined)"/.test(svg))
    throw new Error(name + ": " + JSON.stringify(check));
  results["assets/" + name + ".svg"] = svg + "\n";
}
const md = read("README.md");
const links = featured
  .map(({ name }) => "[" + name + "](https://github.com/nuhmanpk/" + name + ")")
  .join(" · ");
const marker = /<!-- projects -->[\s\S]*?<!-- \/projects -->/;
if (!marker.test(md)) throw new Error("Missing project links in README");
results["README.md"] = md.replace(marker, "<!-- projects -->\n\n" + links + "\n\n<!-- /projects -->");
for (const [key, links] of [
  ["intro", intro],
  ["contact", contacts],
] as const) {
  const html = links
    .map(
      ([id, label, url]) =>
        '<a href="' + url + '"><img alt="' + label + '" src="./assets/badge-' + id + '.svg" /></a>',
    )
    .join("\n");
  const start = "<!-- " + key + " -->",
    end = "<!-- /" + key + " -->";
  const text = results["README.md"];
  const begin = text.indexOf(start),
    finish = text.indexOf(end);
  if (begin < 0 || finish < begin) throw new Error("Missing README markers for " + key);
  results["README.md"] =
    text.slice(0, begin) + start + '\n<p align="center">\n' + html + "\n</p>\n" + text.slice(finish);
}
results["profile.json"] = JSON.stringify(cfg, null, 2) + "\n";
results["data/github.json"] = JSON.stringify(data, null, 2) + "\n";
mkdirSync("assets", { recursive: true });
for (const [name, value] of Object.entries(results)) writeFileSync(name, value);
console.log("Rendered", Object.keys(scenes).length, "SVGs through", data.days.at(-1).date);
