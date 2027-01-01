import React from "react";
import { actor, idle, walk, roll, track } from "./actor";
import { ink, gold, yellow, paper, me } from "./scene";

const scale = 1.55;
const hip = { x: 414, y: 202 };
// Two-link inverse kinematics. First subtract the pen vector from the
// desired ink position, then solve the upper arm and forearm to that wrist.
function write(x, y, angle) {
  const rad = Math.PI / 180;
  const dx = (x - hip.x) / scale - 7.5 - 36 * Math.sin(angle * rad);
  const dy = (y - hip.y) / scale + 30 - 36 * Math.cos(angle * rad);
  const c = (dx * dx + dy * dy - 18 * 18 - 16 * 16) / (2 * 18 * 16);
  if (Math.abs(c) > 1) throw new Error("Pen out of reach at " + x + "," + y);
  const elbow = Math.acos(c);
  const arm = (Math.atan2(dx, dy) - Math.atan2(16 * Math.sin(elbow), 18 + 16 * c)) / rad;
  return { arm, elbow: elbow / rad, wrist: angle - arm - elbow / rad };
}
export function checklist(seed) {
  const random = roll(seed);
  // A few different errands share one timeline. The pen, check strokes,
  // and foreground desk all follow the same clock as the hands and feet.
  const poses = [],
    pens = [],
    first = [],
    second = [],
    desk = [];
  const strokes = [[], []];
  let end = 0;
  for (let pass = 0; pass < 3; pass++) {
    const start = end;
    const rise = start + random(1.7, pass === 0 ? 3.1 : 6.2),
      a = rise + 3.2,
      b = a + random(1.7, 3.3),
      leave = b + random(1.6, 2.6);
    end = leave + random(4.7, 6.5);
    const seated = {
      ...idle,
      x: 135,
      y: 222,
      lean: 8,
      head: 4,
      leg: 86,
      knee: 80,
      far: 76,
      ankle: 79,
      arm: 24,
      elbow: 39,
      back: 40,
      bend: 31,
    };
    poses.push(
      [start, seated],
      ...Array.from({ length: 8 }, (_, i) => [
        start + ((i + 1) * (rise - start)) / 10,
        { elbow: i % 2 ? 35 : 48, bend: i % 2 ? 43 : 26, head: i % 3 ? 4 : 8 },
      ]),
      [rise, { lean: 14, leg: 52, knee: 76, far: 42, ankle: 69, arm: 36, elbow: 45 }],
      [rise + 0.4, { ...idle, x: 146, y: 201, head: -9 }],
      ...walk(rise + 0.57, rise + 2.62, 146, 414, 202, pass === 1 ? 6 : 7),
      [a - 0.39, { ...idle, ...hip, arm: 46, elbow: 52, wrist: 34, head: -9 }],
      [a, { ...write(463, 81, 150), head: -17 }],
      [a + 0.21, write(471, 89, 150)],
      [a + 0.62, write(486, 70, 150)],
      [a + 0.86, { arm: 54, elbow: 61, wrist: 27, head: 1 }],
      [b - 0.45, { arm: 20, elbow: 83, wrist: 16, head: 10 }],
      [b, write(463, 168, 99)],
      [b + 0.23, write(471, 176, 99)],
      [b + 0.63, write(486, 157, 99)],
      [b + 0.9, { arm: 22, elbow: 88, wrist: 15, head: random(2, 14) }],
      [leave - 0.22, { ...idle, head: -10 }],
      [leave - 0.04, { facing: 1 }],
      ...walk(leave, leave + 2.02, 414, 138, 202, 7),
      [leave + 2.16, { ...idle, x: 136, y: 202, facing: -1 }],
      [leave + 2.21, { facing: 1 }],
      [leave + 2.62, { ...seated, lean: 13 }],
      [leave + 2.98, seated],
      [end - 0.65, { head: random(-8, 9), elbow: 49, bend: 25 }],
    );
    pens.push([start, 0], [a - 0.48, 0], [a - 0.4, 1], [leave - 0.48, 1], [leave - 0.38, 0]);
    const ticks = (t) => [
      [start, 1],
      [t, 1],
      [t + 0.22, 0.7],
      [t + 0.63, 0],
      [t + 1.32, 0],
      [t + 1.61, 1],
    ];
    strokes[0].push(a);
    strokes[1].push(b);
    first.push(...ticks(a));
    second.push(...ticks(b));
    desk.push([start, 1], [rise + 0.42, 1], [rise + 0.45, 0], [leave + 2.22, 0], [leave + 2.25, 1]);
  }
  const prop = (
    <g className="pen">
      <path d="M-2-6H2V30L0 36-2 30Z" fill={gold} />
      <path d="M-2 28h4M0 32v3" stroke={ink} />
    </g>
  );
  const who = actor({
    id: "writer",
    duration: end,
    scale,
    ...me,
    accessory: "headphones",
    shirt: yellow,
    prop,
    poses,
  });
  const css =
    who.css +
    track("pen", end, pens, "opacity") +
    track("check0", end, first, "stroke-dashoffset") +
    track("check1", end, second, "stroke-dashoffset") +
    track("infront", end, desk, "opacity") +
    ".pen{opacity:0}.tick{stroke-dasharray:1;stroke-dashoffset:1}";
  const box = (i) => (
    <g transform="translate(0 27)">
      <rect x="-15" y="-15" width="30" height="30" rx="6" fill={paper} />
      <path
        className={"check" + i + " tick"}
        d="M-9 0l8 8 15-19"
        pathLength="1"
        fill="none"
        strokeWidth="5.5"
        stroke="#237455"
      />
    </g>
  );
  return { css, box, node: who.node, strokes, duration: end };
}
