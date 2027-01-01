import React from "react";
import { Stage, Talk, Burst, art } from "./show/props";
import { motion, windowed } from "./show/motion";
import { actor, idle, roll, walk, track } from "./actor";
import { blue, ink, yellow, paper, me } from "./scene";

export function crew(seed) {
  const random = roll(seed + 213);
  const high = { ...idle, x: 179, y: 167, arm: 132, elbow: 26, back: -15, bend: 12 };
  const waves = (t) =>
    Array.from({ length: 6 }, (_, i) => [
      t + i * 0.24,
      { arm: i % 2 ? 121 : 144, elbow: i % 2 ? 19 : 37, head: i % 2 ? 6 : -9 },
    ]);
  // Alternate the feet on the ladder. Its horizontal rungs are 29 units apart.
  const climb = (start, down) =>
    Array.from({ length: 9 }, (_, i) => {
      const rung = down ? i : 8 - i;
      const lift = i % 4 < 2;
      const bent = i % 2;
      const k = bent ? 47 : 8;
      return [
        start + i * 0.24,
        {
          x: 179 - rung * 2.2,
          y: 167 + rung * 14.5,
          lean: 0,
          head: down ? 13 : -14,
          leg: lift ? k : 4,
          knee: lift ? k * 2 : 0,
          far: lift ? -5 : -k,
          ankle: lift ? 0 : -k * 2,
          arm: lift ? 45 : 124,
          elbow: 32,
          back: lift ? -118 : -46,
          bend: -15,
        },
      ];
    });
  const onLadder = { scale: 1.16, duration: 8, shirt: yellow, ...me };
  const ladder = actor({
    ...onLadder,
    id: "climb",
    poses: [
      [0, high],
      [0.3, { arm: 42, head: 8 }],
      ...climb(0.54, true),
      [2.75, { ...idle, x: 161, y: 283, head: 8, back: -66, bend: -18, arm: 77, elbow: 30 }],
      [3.1, { lean: 8, arm: 115, elbow: 23, head: -15 }],
      [3.7, { lean: 0, arm: 60, elbow: 14, head: -20 }],
      ...climb(4, false),
      [6.25, high],
      ...waves(6.52),
    ],
  });
  // A slip, a soft landing on the crash mat, and a quick return to the ladder.
  const slip = actor({
    ...onLadder,
    id: "slip",
    poses: [
      [0, high],
      ...waves(0.14),
      [1.57, { head: 15, arm: 61, lean: 9 }],
      [1.92, { head: -6, arm: 143, leg: 25, knee: 31, back: -81 }],
      [2.12, { x: 186, y: 164, lean: 2, arm: 160, back: -135, far: -26, leg: 47, spin: 9 }],
      [
        2.34,
        { x: 196, y: 185, arm: 102, back: -92, elbow: 9, bend: -24, far: -59, leg: 16, knee: 48, spin: 34 },
      ],
      [2.65, { x: 208, y: 223, arm: 157, back: -124, far: -12, leg: 85, knee: 22, spin: 70 }],
      [2.86, { x: 232, y: 255, spin: 83, arm: 82, elbow: 34, back: -74, leg: 28, far: -9, knee: 0 }],
      [3.06, { x: 251, y: 307, spin: 90, arm: 35, elbow: 13, back: -16, leg: 4, far: -7 }],
      [3.18, { x: 253, y: 319, spin: 91, arm: 46, back: -9, head: -5 }],
      [3.48, { x: 246, y: 271, spin: 52, arm: 132, back: -85, leg: 43, knee: 65, far: -36 }],
      [3.71, { x: 243, y: 273, spin: 3, leg: 33, knee: 64, far: -28, arm: 81 }],
      [
        3.99,
        {
          x: 236,
          y: 307,
          spin: 0,
          facing: -1,
          lean: 12,
          arm: 38,
          back: -19,
          leg: 93,
          knee: 65,
          far: 72,
          ankle: 63,
        },
      ],
      [4.57, { head: -14, lean: -3, arm: 141, elbow: 21 }],
      [4.92, { head: 7, lean: 12, arm: 26, leg: 52, knee: 67, far: 37, ankle: 71 }],
      [5.19, { ...idle, x: 218, y: 296, facing: -1 }],
      ...walk(5.26, 5.73, 218, 162, 296, 2),
      [5.83, { ...idle, x: 161, y: 283, facing: 1 }],
      ...climb(5.92, false),
      [7.97, high],
    ],
  });
  const perch = actor({
    ...onLadder,
    id: "perch",
    poses: [
      [0, high],
      ...waves(0.07),
      [1.7, { head: 8, arm: 100, elbow: 0 }],
      [2, { head: 8, arm: 87, elbow: 4 }],
      [4.6, { head: -7, arm: 87, elbow: 4 }],
      [5, { head: 12, arm: 51, elbow: 22, back: -45 }],
      [5.77, high],
      ...waves(6.34),
    ],
  });
  const t = random(2.4, 4.3),
    u = t + random(2.4, 4.1);
  const work = { ...idle, x: 87, y: 297, arm: 63, elbow: 39, wrist: 61, back: 19, bend: 32, head: 6 };
  const tighten = (start) =>
    Array.from({ length: 7 }, (_, i) => [
      start + i * 0.21,
      { lean: i % 2 ? 9 : 3, arm: i % 2 ? 50 : 61, elbow: 39, wrist: i % 2 ? 36 : 74, head: i % 2 ? 7 : -3 },
    ]);
  const wrench = (
    <g transform="rotate(180)">
      <path d="M-3 9V-20Q-14-26-5-36V-26H5V-36Q14-26 3-20V9Z" fill={blue} />
    </g>
  );
  const mechanic = actor({
    id: "fix",
    duration: u + 5.8,
    hair: "cap",
    scale: 1.18,
    prop: wrench,
    poses: [
      [0, work],
      ...tighten(0.18),
      [t - 0.5, { ...idle, head: -14, wrist: 34 }],
      [t - 0.05, { facing: 1 }],
      ...walk(t, t + 1.38, 87, -54, 297, 5, { wrist: 45 }),
      ...walk(u, u + 1.35, -54, 87, 297, 5, { wrist: 45 }),
      [u + 1.65, work],
      ...tighten(u + 1.95),
      [u + 3.71, { ...idle, head: -9, arm: 115, elbow: 21, wrist: 28 }],
      [u + 4.27, { head: 11, arm: 25, elbow: 27, wrist: 60 }],
      [u + 5.1, work],
    ],
  });
  const css =
    ladder.css +
    mechanic.css +
    perch.css +
    slip.css +
    [
      motion(
        "cushion",
        [
          [0, 250, 355, 0, 0],
          [22, 250, 355, 0, 0],
          [33, 250, 355, 0, 1.05],
          [37, 250, 355],
          [40, 250, 355, 0, 1.14, 0.55],
          [44, 250, 355, 0, 0.97, 1.12],
          [48, 250, 355],
          [61, 250, 355],
          [67, 250, 355, 0, 0],
          [100, 250, 355, 0, 0],
        ],
        "ease-in-out",
      ),
      motion("chuteOpen", [
        [0, 220, 81, 0, 0],
        [28, 220, 81, 0, 0],
        [32, 191, 115, -13, 0.63],
        [38, 209, 196, 6, 0.68],
        [43, 209, 196, 5, 0.68],
        [51, 239, 207, 0, 0],
        [100, 239, 207, 0, 0],
      ]),
      windowed("surprise", 21, 34),
      windowed("land", 37, 46),
      windowed("alright", 50, 65),
      windowed("gesture", 22, 60, 4),
      motion("roller", [
        [0, 223, 132, 0, 0],
        [23, 223, 132, 0, 0],
        [27, 223, 132],
        [39, 223, 116],
        [49, 223, 135],
        [57, 223, 127],
        [61, 223, 132, 0, 0],
        [100, 223, 132, 0, 0],
      ]),
      `.clue{animation:clue 1.4s alternate infinite ease-in-out;transform-origin:225px 135px}
   @keyframes clue{to{transform:rotate(-12deg)}}
   .thread{animation:thread .58s ease-in-out alternate infinite}
   @keyframes thread{from{transform:scaleY(.17)}to{transform:scaleY(1)}}
   .yo{animation:toy .58s ease-in-out alternate infinite}
   @keyframes toy{from{transform:translateY(12px)}to{transform:translateY(69px)}}
   .wobbleLadder{animation:wobbleLadder 8s infinite;transform-origin:150px 355px}
   @keyframes wobbleLadder{0%,21%,35%,100%{transform:none}24%,29%{transform:rotate(2deg)}26%,31%{transform:rotate(-2deg)}}`,
    ].join("");
  return {
    css,
    node: (
      <>
        <g fill="none" stroke={ink} strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round">
          <Stage id="fall">
            <g className="cushion">
              <path d="M-78-7q-17-34 4-36 70-10 146 0 22 4 9 36Q31 5-78-7Z" fill="#f6c5c4" />
              <path d="M-59-27h18m83 0h16" />
              <text y="-16" textAnchor="middle" fontSize="18">
                catch()
              </text>
            </g>
            <g className="alright">
              <Talk x={327} y={309} words="I'm OK!" color={paper} />
            </g>
          </Stage>
          <Stage id="tumble">
            <g className="cushion">
              <rect x="-84" y="-46" width="168" height="44" rx="16" fill={blue} />
              <text textAnchor="middle" y="-18" fontSize="18">
                safe mode
              </text>
            </g>
            <g className="chuteOpen">
              <path d="M-82 0Q-71-67 0-67T82 0Q58-22 40 0 21-22 0 0-20-22-40 0-62-22-82 0Z" fill={yellow} />
              <path d="M-82 0L0 133 82 0M-40 0L0 133 40 0M0-67Q-40-59-40 0M0-67Q40-59 40 0" />
            </g>
          </Stage>
          <Stage id="falling">
            <g className="surprise">
              <Talk x={79} y={166} words="whoa!" />
            </g>
            <g className="land">
              <Burst x={253} y={296} />
            </g>
            {slip.node}
          </Stage>
          <Stage id="climb">{ladder.node}</Stage>
          <Stage id="upright">
            {perch.node}
            <Stage id="paint">
              <g className="roller">
                <path d="M2 0v-9h16v-11H6" />
                <rect x="-18" y="-27" width="31" height="14" rx="4" fill={yellow} />
              </g>
            </Stage>
            <g className="gesture">
              <Stage id="stretch">
                <g className="clue">
                  <path d="M205 134h42M211 124v20m31-20v20" strokeWidth="5" />
                  <path d="M203 128v12m47-12v12" strokeWidth="4" />
                </g>
              </Stage>
              <Stage id="yoYo">
                <g transform="translate(228 134)">
                  <path className="thread" d="M0 0v69" />
                  <g className="yo">
                    <circle r="10" fill="#ff978a" />
                    <circle r="4" fill={yellow} />
                  </g>
                </g>
              </Stage>
              <Stage id="inspect">
                <path d="M229 134l8-27" strokeWidth="5" />
                <circle cx="241" cy="96" r="14" fill={blue} />
                <path d="M234 94l6-6" stroke={paper} />
              </Stage>
              <Stage id="binoculars">
                <path d="M225 133l-22-30" />
                <path d="M168 92h32v10h-32Z" fill={ink} />
                {[172, 191].map((x) => (
                  <circle key={x} cx={x} cy="99" r="9" fill={blue} strokeWidth="4" />
                ))}
              </Stage>
              <Stage id="idea">
                <Talk x={72} y={154} words="aha!" color={yellow} />
              </Stage>
            </g>
          </Stage>
          {mechanic.node}
        </g>
      </>
    ),
  };
}
