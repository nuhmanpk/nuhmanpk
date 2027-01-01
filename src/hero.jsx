import { program, masks, seconds, stories } from "./show/program";
import { Cats, catStyles } from "./show/cat";
import { Road, roadStyles } from "./show/traffic";
import { Drawings, propStyles } from "./show/props";
import { Bugs, Reactions, bugStyles } from "./show/bugs";
import { Sky, skyStyles } from "./show/sky";
import { crew } from "./crew";
import { traffic } from "./delivery";
import R from "react";
import { renderToStaticMarkup as render } from "react-dom/server";
import fs from "node:fs";
import * as lib from "./characters";
const p = (x, y, props) => render(R.createElement(lib.Person, { x, y, ...props }));
const prop = (name, x, y, s) => render(R.createElement(lib[name], { x, y, s }));
const ink = "#16302a",
  o = "#f2f5f1",
  gold = "#e3a92b",
  mint = "#badfc9",
  peach = "#f9d4bd",
  blue = "#c5dfed",
  lilac = "#dfd5f3";
const a = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const dots = [
  [305, 255],
  [380, 255],
  [432, 290],
  [511, 290],
  [590, 290],
  [660, 255],
  [717, 255],
];
export const hero = (sign, seed) => {
  const cast = crew(seed);
  const reel = program(seed);
  const draw = (component, props) => render(R.createElement(component, props));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 438" width="1000" height="438" role="img" aria-labelledby="t d">
<title id="t">Nuhman PK · Full-stack engineer · AI &amp; open source</title><desc id="d">Nuhman waves from a ladder as a tiny bug races along a Git branch. A cat pounces, a tow truck rescues an auto, and Nuhman lands on a cushion.</desc>
<metadata id="show">${JSON.stringify({ seconds, stories, frames: reel.map((e) => e.story) })}</metadata>
<style>
.staticBug{display:none}
text{font-family:Menlo,monospace;font-weight:600;fill:${ink};stroke:none}
.sc-blink{transform-box:fill-box;transform-origin:center;animation:blink 4s infinite}
@keyframes blink{0%,43%,47%,100%{transform:scaleY(1)}45%{transform:scaleY(.08)}}
.sc-wave{animation:wave 5s infinite}
@keyframes wave{0%,28%,100%{transform:rotate(0)}5%,15%,25%{transform:rotate(13deg)}10%,20%{transform:rotate(-11deg)}}
.sc-type{animation:type .45s alternate infinite ease-in-out}
@keyframes type{to{transform:rotate(-8deg)}}
.sc-steam{animation:steam 2.2s infinite}
@keyframes steam{0%,100%{opacity:0}40%{opacity:.65}100%{transform:translate(4px,-12px)}}
.bug{animation:run 8s linear infinite;transform:translate(504px,278px)}
@keyframes run{
0%,4%{transform:translate(304px,243px) scale(0)}
7%{transform:translate(304px,243px) scale(1)}
19%{transform:translate(377px,243px)}
22%{transform:translate(398px,249px) rotate(27deg)}
26%{transform:translate(415px,272px) rotate(27deg)}
29%{transform:translate(435px,278px)}
55%{transform:translate(590px,278px)}
59%{transform:translate(615px,271px) rotate(-28deg)}
63%{transform:translate(636px,249px) rotate(-28deg)}
66%{transform:translate(656px,243px)}
70%{transform:translate(656px,245px) scale(1.22,.72)}
74%{transform:translate(691px,189px) rotate(-32deg)}
78%{transform:translate(729px,172px) rotate(0)}
82%{transform:translate(775px,193px) rotate(35deg)}
85%,94%{transform:translate(787px,210px) rotate(60deg)}
97%,100%{transform:translate(787px,210px) scale(0)}}
.feet{animation:step .12s linear infinite alternate}
@keyframes step{to{transform:translateX(3px)}}
.net{transform-origin:833px 264px;animation:catch 8s infinite}
@keyframes catch{0%,71%,100%{transform:rotate(-9deg)}80%,90%,95%{transform:rotate(0)}85%{transform:rotate(-4deg)}}
.ok{animation:ok 8s infinite;transform-origin:714px 255px}
@keyframes ok{0%,82%,99%,100%{transform:scale(0)}86%{transform:scale(1.2)}89%,96%{transform:scale(1)}}
.ping{animation:ring 8s infinite;transform-origin:659px 255px}
@keyframes ring{0%,66%,77%,100%{opacity:0}66%{transform:scale(.4)}69%{opacity:1}77%{transform:scale(2.5)}}
.spark{animation:spark 3s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}
@keyframes spark{to{transform:scale(.42) rotate(55deg)}}
${traffic}
${cast.css}
${masks(reel)}
${catStyles}
${roadStyles}
${skyStyles}
${bugStyles}
${propStyles}
@media(prefers-reduced-motion:reduce){*{animation:none!important}.ok,.ping{opacity:0}.cue-upright,.cue-home,.cue-wave,.cue-waiting,.cue-steady,.cue-hotDrink{opacity:1}.staticBug{display:inline}}
</style>
<rect width="1000" height="438" rx="18" fill="#e7ece8"/>
${draw(Drawings)}
${draw(Sky)}
<g fill="none" stroke="${ink}" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round">
<path stroke="#aec3b8" stroke-width="1.6" d="M40 355H960M82 365h127m71 0h45m426 0h154"/>
<rect x="176" y="55" width="658" height="272" rx="16" fill="#b6cbc0"/>
<rect x="166" y="46" width="660" height="272" rx="16" fill="${o}"/>
<path d="M167 87H825"/>
${[peach, gold, mint].map((c, i) => `<circle cx="${192 + i * 20}" cy="67" r="5" fill="${c}" stroke-width="1.6"/>`).join("")}
<text x="499" y="73" font-size="16" text-anchor="middle">nuhmanpk / README.md</text>
<path d="M771 61h27m-27 6h27m-27 6h19"/>
<path class="swoosh" d="M611 177Q670 166 739 175" stroke="${gold}" stroke-width="12"/>
<g class="title" stroke="none">${fs.readFileSync("src/lettering.paths")}</g>
<path d="M287 255H732" stroke-width="3"/>
<path d="M380 255C413 255 401 290 435 290H590C630 290 615 255 660 255" stroke-width="4" stroke="#408665"/>
<path class="branch" d="M380 255C413 255 401 290 435 290H590C630 290 615 255 660 255" stroke-width="5" stroke="${gold}"/>
${dots.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="8" fill="${[o, blue, mint, mint, mint, gold, o][i]}"/>`).join("")}
<text x="746" y="260" font-size="14">main</text>
<g class="cue cue-catchBug"><circle class="ping" cx="659" cy="255" r="10" stroke="${gold}"/>
<g class="ok"><circle cx="717" cy="255" r="15" fill="${mint}"/><path d="M710 255l5 5 9-11"/></g></g>
<defs><g id="steps"><path d="M127 355L168 129M183 355L210 129" stroke-width="4"/>
${a(8, (i) => `<path d="M${130 + 5.2 * i} ${339 - i * 29}H${185 + i * 3.5}" stroke-width="3"/>`)}
</g></defs>
<g class="cue cue-steady"><use href="#steps"/></g>
<g class="cue cue-falling"><g class="wobbleLadder"><use href="#steps"/></g></g>
<g fill="${gold}" stroke-width="1.7">${[
    [83, 125, 11],
    [112, 92, 6],
    [910, 64, 13],
    [955, 83, 6],
    [249, 214, 7],
  ]
    .map(
      ([x, y, r]) =>
        `<path class="spark" d="M${x} ${y - r}q1 ${r - 1} ${r} ${r}q-${r - 1} 1 -${r} ${r}q-1 -${r - 1} -${r} -${r}q${r - 1} -1 ${r} -${r}Z"/>`,
    )
    .join("")}</g>
<path fill="${blue}" d="M318 355v-20h109v20z"/><path d="M338 335v-7h32v7m30 11h10"/>
</g>
${render(cast.node)}
<defs><g id="catcher">
${p(881, 293, { s: 1.28, hair: "bun", look: 1, dir: -1, front: [52, 49], back: [-18, 34], shirt: lilac })}
<g fill="none" stroke="${ink}" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.3">
<g class="net">
<path d="M839 271L799 222" stroke-width="7"/><path d="M839 271L799 222" stroke="${gold}" stroke-width="3"/>
<path d="M765 173Q750 223 803 227Q826 208 804 172Z" fill="#c5dfed" fill-opacity=".85"/>
<path stroke-width="1.2" opacity=".65" d="M764 190l32 35m-33-18 36-33m-24 43 34-33m-24 38 27-25m-43-22 41 42m-25-44 27 30"/>
<ellipse cx="784" cy="174" rx="24" ry="7" fill="${o}"/>
</g>
<circle cx="833" cy="264" r="4.1" fill="#f2f5f1" stroke-width="1.9"/></g></g></defs>
<g class="cue cue-catchBug"><g class="leapCatch"><use href="#catcher"/></g></g>
<g class="cue cue-waiting"><g class="catcher"><use href="#catcher"/></g></g>
<g fill="none" stroke="${ink}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><g class="staticBug" transform="translate(500 278)"><use href="#beetle"/></g>
${draw(Reactions)}
</g>
<g class="cue cue-hotDrink">${prop("Mug", 394, 335, 1.7)}${prop("Steam", 392, 310)}</g>${prop("Plant", 940, 354)}
<g stroke-linecap="round">
<path d="M46 410H954" stroke="#bdcfc6" stroke-width="4" stroke-dasharray="44 44"/>
<path d="M97 386H256M296 386H365m292 0h48m26 0h168" stroke="#d0dcd6" stroke-width="2"/>
</g>
<g stroke="${ink}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" fill="none">
${draw(Bugs)}
${draw(Cats)}
</g>
${draw(Road, { sign })}
</svg>`;
};
