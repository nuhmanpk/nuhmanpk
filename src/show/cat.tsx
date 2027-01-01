import React from "react";
import { Stage, Talk, Parcel, Burst, art } from "./props";
import { motion, windowed } from "./motion";
import { gold, ink, blue, peach, yellow, paper, mint, lilac, tr, repeat } from "../scene";

export const catStyles = [
  motion("stalk", [
    [0, 540, 355],
    [16, 540, 355],
    [28, 530, 355, -2, 1.1, 0.75],
    [32, 526, 355, 0, 1.15, 0.62],
    [37, 542, 314, -27, 1.12, 1.12],
    [42, 573, 279, -12, 1.12],
    [46, 591, 268, 0, 1.05],
    [50, 610, 271, 8],
    [55, 626, 292, 21],
    [60, 639, 355, 0, 1.13, 0.77],
    [64, 639, 355, 0, 0.94, 1.1],
    [69, 639, 355],
    [76, 639, 355],
    [82, 612, 330, -9],
    [88, 585, 355, 0, 1.07, 0.86],
    [93, 561, 336, -6],
    [98, 540, 355],
    [100, 540, 355],
  ]),
  motion("snack", [
    [0, 298, 243, 0, 0],
    [3, 302, 243],
    [14, 378, 243],
    [20, 407, 262, 36],
    [25, 435, 278],
    [32, 521, 277],
    [36, 565, 251, -33],
    [40, 600, 241, -12],
    [42, 626, 228, 8],
    [46, 650, 231, 55],
    [50, 670, 244, 104],
    [55, 691, 279, 152],
    [60, 693, 335, 178],
    [64, 684, 327, 180],
    [69, 687, 329, 165],
    [73, 672, 335, 180, 0],
    [100, 672, 335, 180, 0],
  ]),
  windowed("grab", 31, 73, 3),
  windowed("ding", 41, 54),
  windowed("purr", 61, 85),
  motion("skater", [
    [0, 540, 355],
    [9, 540, 355],
    [15, 568, 289, -10],
    [21, 600, 260, 0],
    [29, 625, 332, 0, 1.1, 0.8],
    [34, 640, 332],
    [50, 783, 332, 0],
    [62, 981, 332, -8],
    [69, 1100, 332, 0, 0],
    [69.1, -100, 332, 0, 0],
    [69.5, -86, 332],
    [78, 312, 332],
    [83, 450, 331],
    [89, 520, 256, -12],
    [93, 536, 278],
    [98, 540, 355, 0, 1.05, 0.9],
    [100, 540, 355],
  ]),
  motion("deck", [
    [0, -100, 355],
    [18, 470, 355],
    [29, 625, 355],
    [34, 640, 355],
    [50, 783, 355],
    [62, 981, 355, -8],
    [69, 1100, 355, 0, 0],
    [69.1, -100, 355, 0, 0],
    [69.5, -86, 355],
    [78, 312, 355],
    [83, 450, 355],
    [100, 1140, 355],
  ]),
  motion(
    "saucer",
    [
      [0, -130, 245],
      [14, 360, 277],
      [21, 540, 277],
      [73, 540, 277],
      [82, 590, 277],
      [100, 1190, 277],
    ],
    "ease-in-out",
  ),
  motion(
    "levitate",
    [
      [0, 540, 355],
      [29, 540, 355],
      [36, 540, 337, -9],
      [48, 540, 308, 30, 0.6],
      [52, 543, 284, 72, 0],
      [63, 542, 284, 0, 0],
      [66, 539, 306, 14, 0.7],
      [72, 540, 355, 0, 1.14, 0.7],
      [76, 540, 355],
      [100, 540, 355],
    ],
    "ease-in-out",
  ),
  windowed("tractor", 23, 70, 5),
  windowed("aliens", 48, 65),
  motion(
    "moth",
    [
      [0, 1020, 200],
      [22, 682, 259],
      [32, 620, 270],
      [41, 597, 250],
      [52, 417, 254],
      [64, 264, 302],
      [74, 347, 278],
      [80, 490, 249],
      [100, 1055, 222],
    ],
    "ease-in-out",
  ),
  motion("bound", [
    [0, 540, 355],
    [19, 540, 355],
    [26, 573, 334, -16],
    [32, 586, 355, 0, 1.1, 0.7],
    [40, 570, 270, 4],
    [45, 557, 289, 0, -1, 1],
    [51, 520, 355, 0, -1.1, 0.8],
    [57, 412, 296, 18, -1, 1],
    [63, 319, 355, 0, -1, 1],
    [67, 311, 355, 0, -1, 0.84],
    [69, 309, 355],
    [77, 397, 273, -15],
    [84, 462, 355],
    [89, 498, 314, -4],
    [95, 540, 355],
    [100, 540, 355],
  ]),
  motion("boxCat", [
    [0, 540, 355],
    [12, 540, 355, 0, 1.13, 0.72],
    [20, 622, 261, -10],
    [25, 681, 280, 34],
    [30, 697, 346, 75, 0.6],
    [31, 698, 349, 80, 0],
    [41, 293, 329, 5, 0],
    [45, 290, 305, -16],
    [53, 290, 313, 7],
    [61, 290, 305, -8],
    [67, 290, 345, 0, 0],
    [70, 700, 344, 0, 0],
    [75, 700, 306, 0, -1, 1],
    [82, 627, 251, 21, -1, 1],
    [90, 542, 355, 0, -1.14, 0.75],
    [94, 540, 355, 0, -1, 1],
    [96, 540, 355],
    [100, 540, 355],
  ]),
  motion(
    "openBox",
    [
      [0, 0, 0, 0, 0],
      [8, 0, 0, 0, 1.1],
      [11, 0, 0],
      [85, 0, 0],
      [97, 0, 0, 0, 0],
      [100, 0, 0, 0, 0],
    ],
    "ease-in-out",
  ),
  motion(
    "laser",
    [
      [0, 690, 355, 0, 0],
      [6, 657, 355],
      [24, 743, 355],
      [36, 720, 281],
      [47, 510, 389],
      [65, 293, 385],
      [79, 413, 345],
      [92, 586, 355],
      [97, 586, 355, 0, 0],
      [100, 586, 355, 0, 0],
    ],
    "ease-in-out",
  ),
  motion("lunge", [
    [0, 540, 355],
    [9, 543, 355, 0, 1.1, 0.7],
    [22, 657, 355],
    [31, 697, 355, 0, 1.1, 0.85],
    [37, 686, 309, -15],
    [44, 641, 367, 0, -1, 1],
    [54, 496, 380, 0, -1, 1],
    [63, 354, 382, 0, -1, 1],
    [67, 337, 385, 0, -1, 0.7],
    [72, 343, 383],
    [80, 425, 353],
    [89, 495, 329, -7],
    [95, 540, 355],
    [100, 540, 355],
  ]),
  motion("fishRun", [
    [0, 540, 355],
    [14, 540, 355, 0, 1.1, 0.8],
    [24, 606, 296, -20],
    [33, 655, 355],
    [42, 672, 355],
    [45, 672, 355, 0, -1, 1],
    [61, 552, 355, 0, -1, 1],
    [71, 501, 355, 0, -1, 1],
    [74, 501, 355],
    [85, 540, 355],
    [100, 540, 355],
  ]),
  motion("fishDinner", [
    [0, 980, 356, 0, 0],
    [5, 928, 338, -33],
    [18, 784, 259, 16],
    [28, 692, 317, 53],
    [33, 685, 344, 92],
    [42, 703, 344, 95],
    [45, 641, 344, 85],
    [61, 521, 344, 92],
    [71, 470, 344, 96],
    [74, 532, 344, 95],
    [85, 571, 344, 94],
    [91, 571, 344, 98, 0],
    [100, 571, 344, 98, 0],
  ]),
  motion("springCat", [
    [0, 540, 355],
    [8, 540, 355, 0, 1.1, 0.65],
    [18, 584, 281, -11],
    [27, 614, 339, 0, 1.2, 0.64],
    [35, 621, 262, 120],
    [41, 625, 253, 202],
    [48, 627, 284, 307],
    [53, 628, 338, 360, 1.13, 0.72],
    [62, 630, 254, 362],
    [72, 626, 339, 360, 1.15, 0.7],
    [81, 567, 272, 355],
    [91, 540, 355, 360, 1.08, 0.84],
    [100, 540, 355, 360],
  ]),
  motion(
    "airlift",
    [
      [0, -130, 250],
      [15, 540, 256],
      [21, 540, 277],
      [33, 540, 277],
      [47, 363, 263],
      [60, 700, 263],
      [74, 540, 277],
      [83, 540, 269],
      [100, 1130, 252],
    ],
    "ease-in-out",
  ),
  motion(
    "dangling",
    [
      [0, 540, 355],
      [33, 540, 355],
      [47, 363, 341],
      [60, 700, 341],
      [74, 540, 355],
      [100, 540, 355],
    ],
    "ease-in-out",
  ),
  windowed("lineOut", 18, 81, 6),
  `.tail{animation:tail 1.8s ease-in-out infinite alternate;transform-origin:-23px -6px}
 @keyframes tail{to{transform:rotate(-32deg)}}
 .kitten{animation:lookAround 5.5s ease-in-out infinite;transform-origin:21px -12px}
 @keyframes lookAround{0%,45%,100%{transform:rotate(0)}12%,29%{transform:rotate(-13deg)}68%{transform:rotate(8deg)}}
 .wing{animation:flit .18s alternate infinite}
 @keyframes flit{to{transform:scaleX(.3)}}
 .zzz{animation:sleepy 2.5s ease-out infinite}
 @keyframes sleepy{0%{opacity:0;transform:translate(563px,330px) scale(.4)}18%{opacity:1}100%{opacity:0;transform:translate(602px,241px) scale(1.6) rotate(-23deg)}}
 .doze{animation:doze 8s ease-in-out infinite;transform-origin:540px 355px}
 @keyframes doze{0%,100%{transform:none}16%,60%,86%{transform:scaleY(.62)}37%,73%{transform:scaleY(.74)}}
 .whiskers{animation:dozeEyes 8s infinite}
 @keyframes dozeEyes{0%,100%{transform:none}14%,86%{transform:translate(0,0) scaleY(.18)}}`,
].join("\n");

function Cat({ sleep = false, grab = false }) {
  return (
    <>
      <path className="tail" d="M-22-5q-17 7-29-5t-20-7" stroke={ink} strokeWidth="9" />
      <path d="M-32-1Q-26-36 2-28Q19-28 23-1Z" fill={gold} />
      <path d="M-20-21l4 7m5-12 3 7" />
      <path d="M-24-1q3-8 12 0ZM6-1q3-8 13 0Z" fill={yellow} />
      {grab && (
        <g className="grab">
          <path d="M10-19Q32-13 49-34q8-9 11 1Q43-10 14-8" fill={gold} />
          <circle cx="56" cy="-35" r="5" fill={yellow} />
        </g>
      )}
      <g className="kitten">
        <path d="M5-17L6-38l10 8q7-3 14 0l11-8-1 21Q39-3 23-3T5-17Z" fill="#f4c45f" />
        <g transform="translate(0 -17)">
          <g className={sleep ? "whiskers" : "sc-blink"}>
            <path d="M15-1v2m16-2v2" strokeWidth="3.6" />
          </g>
        </g>
        <path d="M21-13h3m-12 2-11-1m11 5-10 2m34-6 10-1m-10 5 9 2" />
      </g>
    </>
  );
}
export function Cats() {
  return (
    <>
      <defs>
        <g id="tabby">
          <Cat />
        </g>
        <g id="portalBox">
          <g className="openBox">
            <path d="M-36 0v-39h72V0ZM-36-39l-17-10H-8l8 10 8-10h45l-17 10" fill={peach} />
            <text y="-13" textAnchor="middle" fontSize="17">
              .zip
            </text>
          </g>
        </g>
      </defs>
      <Stage id="home">
        <g transform="translate(540 355)">{art("tabby")}</g>
      </Stage>
      <Stage id="pounce">
        <g className="stalk">
          <Cat grab />
        </g>
        <g className="ding">
          <Burst x={626} y={244} />
        </g>
        <g className="snack">{art("beetle")}</g>
        <g className="purr">
          <g className="bob">
            <Talk x={665} y={303} words="meow!" />
          </g>
          {artAt("love", 593, 305)}
        </g>
      </Stage>
      <Stage id="skateboard">
        <g className="deck">
          <path d="M-58-29q5 7 12 7h90q10 0 13-7l3 5q-4 12-15 12h-93q-10 0-13-12Z" fill={lilac} />
          {[-32, 33].map((x) => (
            <circle key={x} cx={x} cy="-6" r="6" fill={gold} />
          ))}
        </g>
        <g className="skater">
          {art("tabby")}
          <path d="M8-22h33q0 11-9 11t-9-8q-2 9-9 7t-6-10" fill={ink} />
        </g>
      </Stage>
      <Stage id="ufo">
        <g className="tractor">
          <path d="M533 281L463 354H615L546 281Z" fill={gold} opacity=".45" stroke="none" />
          <ellipse cx="540" cy="354" rx="76" ry="6" fill={yellow} />
        </g>
        <g className="levitate">{art("tabby")}</g>
        <g className="saucer">
          <path d="M-37 0q0-55 37-55t37 55" fill={blue} />
          <path d="M-23-14q2-30 22-30t23 31" fill={mint} />
          <path d="M-9-31l3 4m14-4-3 4" strokeWidth="5" />
          <ellipse rx="64" ry="17" fill={lilac} />
          {repeat(5, (i) => (
            <circle cx={-43 + 21.5 * i} r="5" fill={i % 2 ? gold : paper} />
          ))}
        </g>
        <g className="aliens">
          <Talk x={681} y={312} words="pspsps?" />
        </g>
      </Stage>
      <Stage id="chase">
        <g className="bound">{art("tabby")}</g>
        <g className="moth">
          <g className="wing">
            <path d="M0 0C-32-39-31 23 0 5C31 23 32-39 0 0Z" fill={peach} />
            <path d="M0 0C-26 28-7 26 0 6C12 30 22 23 0 0Z" fill={gold} />
          </g>
          <path d="M-4-8L0-3l5-6M0-3v11" />
        </g>
      </Stage>
      <Stage id="portal">
        <g className="boxCat">{art("tabby")}</g>
        {artAt("portalBox", 700, 355)}
        {artAt("portalBox", 290, 355)}
      </Stage>
      <Stage id="mouse">
        <g className="lunge">{art("tabby")}</g>
        <g className="laser">
          <circle r="15" fill="#e56355" opacity=".25" stroke="none" />
          <circle r="5" fill="#e85342" />
        </g>
      </Stage>
      <Stage id="fish">
        <g className="fishRun">{art("tabby")}</g>
        <g className="fishDinner">
          <path d="M11 0q-15-17-30 0 15 17 30 0l11 8V-8Z" fill={blue} />
          <circle cx="-10" cy="-2" r="2" fill={ink} />
        </g>
      </Stage>
      <Stage id="nap">
        <g className="doze">
          <g transform="translate(540 355)">
            <Cat sleep />
          </g>
        </g>
        {repeat(3, (i) => (
          <text className="zzz" style={{ animationDelay: i * 0.81 + "s" }} fontSize="21">
            z
          </text>
        ))}
      </Stage>
      <Stage id="bounce">
        <g transform="translate(620 355)">
          <g className="openBox">
            <path d="M-53-23V0m106-23V0M-60-21Q0-9 60-21" strokeWidth="6" stroke={ink} />
            <path d="M-60-22Q0-10 60-22" stroke={mint} strokeWidth="3" />
          </g>
        </g>
        <g className="springCat">{art("tabby")}</g>
      </Stage>
      <Stage id="rescue">
        <g className="airlift">
          <path className="lineOut" d="M0 0L-21 63h34L0 0" strokeWidth="2.1" />
          {art("quad")}
        </g>
        <g className="dangling">
          {art("tabby")}
          <path className="lineOut" d="M-21-15q0 24 33 8" stroke={ink} strokeWidth="4" />
        </g>
      </Stage>
    </>
  );
}
function artAt(id, x, y) {
  return <g transform={tr(x, y)}>{art(id)}</g>;
}
