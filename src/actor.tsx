import React from "react";
import { Head, type Accessory, type Facial, type Hair } from "./characters";
import { ink, paper, tr } from "./scene";

// Each animated joint has its own local origin. Baking poses into a handful
// of transform tracks keeps the drawings independent of JavaScript in GitHub.
export function track(id, duration, keys, property = "transform", ease = "linear") {
  const frames = keys
    .map(
      ([time, value]) => Number(((100 * time) / duration).toFixed(3)) + "%{" + property + ":" + value + "}",
    )
    .join("");
  return (
    "." +
    id +
    "{animation:" +
    id +
    " " +
    duration +
    "s " +
    ease +
    " infinite}@keyframes " +
    id +
    "{" +
    frames +
    "}"
  );
}
const round = (n) => Math.round(n * 10) / 10;
export const move = (x, y) => "translate(" + round(x) + "px," + round(y) + "px)";
export const rot = (n) => "rotate(" + round(n) + "deg)";
export function roll(seed) {
  let state = seed || 1;
  return (lo, hi) => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return round(lo + ((hi - lo) * state) / 4294967296);
  };
}
type ActorOptions = {
  id: string;
  duration: number;
  scale?: number;
  hair?: Hair;
  facial?: Facial;
  accessory?: Accessory;
  shirt?: string;
  poses: Array<Array<number | Record<string, number>>>;
  prop?: React.ReactNode;
  look?: number;
};
export function actor({
  id,
  duration,
  scale = 1,
  hair = "short",
  facial = "none",
  accessory = "none",
  shirt = paper,
  poses,
  prop = null,
  look = 1,
}: ActorOptions) {
  const base = {
    x: 0,
    y: 0,
    facing: 1,
    spin: 0,
    head: 0,
    lean: 0,
    arm: 12,
    elbow: 12,
    wrist: 0,
    back: -9,
    bend: 12,
    leg: 5,
    knee: 0,
    far: -5,
    ankle: 0,
  };
  const first = { ...base, ...(poses[0][1] as Record<string, number>) };
  let prev = first;
  const states = poses.map(([time, pose]) => {
    prev = { ...prev, ...(pose as Record<string, number>) };
    return [time, prev];
  });
  states.push([duration, first]);
  const channels = {
    root: (p) => move(p.x, p.y) + (p.spin ? " " + rot(p.spin) : ""),
    turn: (p) => "scaleX(" + p.facing + ")",
    head: (p) => rot(p.head),
    torso: (p) => rot(p.lean),
    front: (p) => rot(-p.arm),
    fore: (p) => rot(-p.elbow),
    tool: (p) => rot(-p.wrist),
    back: (p) => rot(-p.back),
    bend: (p) => rot(-p.bend),
    leg: (p) => rot(-p.leg),
    knee: (p) => rot(p.knee),
    far: (p) => rot(-p.far),
    ankle: (p) => rot(p.ankle),
  };
  let css = "";
  for (const [name, fn] of Object.entries(channels)) {
    const vals = states.map(([time, p]) => [time, fn(p)]);
    const keys = vals.filter(
      ([, v], i) => i === 0 || i === vals.length - 1 || vals[i - 1][1] !== v || vals[i + 1][1] !== v,
    );
    if (keys.length > 2) css += track(id + name, duration, keys);
  }
  const joint = (name, children) => (
    <g
      className={id + name}
      transform={channels[name](first)
        .replace(/px|deg/g, "")
        .replace(/scaleX\(([^)]+)\)/, "scale($1 1)")}
    >
      {children}
    </g>
  );
  const stroke = (length, width, color) => (
    <g fill="none" strokeLinecap="round">
      <path d={"M0 0v" + length} stroke={ink} strokeWidth={width + 2.8} />
      <path d={"M0 0v" + length} stroke={color} strokeWidth={width} />
    </g>
  );
  function arm(front) {
    return (
      <g transform={tr(front ? 7.5 : -7.5, -30)}>
        {joint(
          front ? "front" : "back",
          <>
            {stroke(18, 5.4, shirt)}
            <g transform={tr(0, 18)}>
              {joint(
                front ? "fore" : "bend",
                <>
                  {stroke(16, 5.4, shirt)}
                  <g transform={tr(0, 16)}>
                    {front && prop && joint("tool", prop)}
                    <circle r="3.3" fill={paper} />
                  </g>
                </>,
              )}
            </g>
          </>,
        )}
      </g>
    );
  }
  function leg(front) {
    return (
      <g transform={tr(front ? 5.5 : -5, 0)}>
        {joint(
          front ? "leg" : "far",
          <>
            {stroke(23, 6.7, ink)}
            <g transform={tr(0, 23)}>
              {joint(
                front ? "knee" : "ankle",
                <>
                  {stroke(22, 6.7, ink)}
                  <path d="M-3 25q0-9 12 0z" fill={ink} />
                </>,
              )}
            </g>
          </>,
        )}
      </g>
    );
  }
  const node = (
    <g fill="none" stroke={ink} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
      {joint(
        "root",
        <g transform={"scale(" + scale + ")"}>
          {joint(
            "turn",
            <>
              {leg(false)}
              {leg(true)}
              {joint(
                "torso",
                <>
                  {arm(false)}
                  <path d="M-3-30v-15h6v15" fill={paper} />
                  <path d="M-13-29Q-1-37 13-29L11-1H-11Z" fill={shirt} />
                  <path d="M-5-32q5 6 10 0M0-29v11" />
                  <path d="M-11-3h22v5h-22Z" fill={ink} />
                  <g transform="translate(0 -41)">
                    {joint(
                      "head",
                      <Head
                        x={0}
                        y={-17}
                        r={19}
                        hair={hair}
                        facial={facial}
                        accessory={accessory}
                        look={look}
                      />,
                    )}
                  </g>
                  {arm(true)}
                </>,
              )}
            </>,
          )}
        </g>,
      )}
    </g>
  );
  return { node, css };
}

// Alternating heel strikes and bent-knee passing poses, measured from hip height.
export function walk(start, end, from, to, hip, steps, carry = {}) {
  const pts = [];
  for (let i = 0; i <= steps * 2; i++) {
    const u = i / (steps * 2);
    const lead = i % 4 < 2,
      pass = i % 2 === 1;
    const [leg, knee, far, ankle] = pass ? [24, 48, 0, 0] : [22, 4, -19, 6];
    pts.push([
      start + (end - start) * u,
      {
        x: from + (to - from) * u,
        y: hip + (pass ? 0 : 3),
        facing: to > from ? 1 : -1,
        lean: 4,
        head: pass ? 2 : -3,
        leg: lead ? leg : far,
        knee: lead ? knee : ankle,
        far: lead ? far : leg,
        ankle: lead ? ankle : knee,
        arm: pass ? 0 : lead ? -22 : 27,
        elbow: 22,
        back: pass ? 0 : lead ? 27 : -22,
        bend: 22,
        ...carry,
      },
    ]);
  }
  return pts;
}
export const idle = {
  leg: 5,
  knee: 0,
  far: -5,
  ankle: 0,
  lean: 0,
  head: 0,
  arm: 12,
  elbow: 9,
  back: -12,
  bend: 10,
  wrist: 0,
};
