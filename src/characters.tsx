// Hand-drawn cast in a thin-ink "avatar" style: big round white heads, solid
// black hair, dot eyes, a tiny nose, white clothes over pastel backdrops.
// Every figure is computed in absolute SVG coordinates (no group transforms),
// so scenes can pose limbs from a clock and CSS can rotate around real joints.
import React from "react";

export const INK = "#16302a";
export const PAPER = "#f2f5f1";

export type Hair = "short" | "curly" | "long" | "bun" | "mohawk" | "side" | "bald" | "cap" | "fluffy";
export type Accessory = "none" | "glasses" | "earring" | "headphones";
export type Facial = "none" | "stubble" | "full" | "mustache" | "young";

type Anim = "wave" | "type" | "swing" | "swing-back" | "lift" | "scribble";

/** Standing hip height above the ground at scale 1 */
export const LEG = 49;
/** Seat height for a sitting figure at scale 1 */
export const SEAT = 27;

const rad = (d: number) => (d * Math.PI) / 180;
/** Round trig results so server and browser render identical markup */
export const r2 = (v: number) => Math.round(v * 100) / 100;

function joint(x: number, y: number, ang: number, len: number, dir: number): [number, number] {
  return [r2(x + dir * Math.sin(rad(ang)) * len), r2(y + Math.cos(rad(ang)) * len)];
}

/** Leg and arm angles for a walk cycle at phase p (radians) */
export function walkPose(p: number, stride = 20) {
  const a = Math.sin(p) * stride;
  const lift = Math.max(0, Math.cos(p)) * 14;
  const lift2 = Math.max(0, -Math.cos(p)) * 14;
  return {
    frontLeg: [a, lift] as [number, number],
    backLeg: [-a, lift2] as [number, number],
    front: [-a * 0.8, 14] as [number, number],
    back: [a * 0.8, 12] as [number, number],
    /** body bounce */
    dy: -Math.abs(Math.cos(p)) * 1.6,
  };
}

/** Outlined tube through a list of points (a limb) */
function Tube({ pts, w, fill, line }: { pts: [number, number][]; w: number; fill: string; line: number }) {
  const d = pts.map((p, i) => `${i ? "L" : "M"}${p[0]} ${p[1]}`).join(" ");
  return (
    <>
      <path
        d={d}
        fill="none"
        stroke={INK}
        strokeWidth={w + line * 2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d={d} fill="none" stroke={fill} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

export function Head({
  x,
  y,
  r = 19,
  hair = "short",
  accessory = "none",
  facial = "none",
  mouth = "smile",
  look = 0,
  dir = 1,
}: {
  x: number;
  y: number;
  r?: number;
  hair?: Hair;
  accessory?: Accessory;
  facial?: Facial;
  mouth?: "smile" | "open" | "flat";
  look?: number;
  dir?: number;
}) {
  const k = r / 14; // shapes below are drawn for r = 14
  const P = (px: number, py: number) => `${r2(x + px * k)} ${r2(y + py * k)}`;
  const lx = look * dir * 1.6;
  const line = Math.max(0.9, 1.15 * k);
  const faceInk = facial === "full" ? PAPER : INK;

  const hairShape: Record<Hair, React.ReactNode> = {
    short: (
      <path
        d={`M${P(-14, 0)} C${P(-15.5, -17)} ${P(15.5, -17)} ${P(14, 0)} C${P(13, -5)} ${P(11, -8)} ${P(
          8,
          -8.5,
        )} C${P(3, -9.5)} ${P(-4, -9.5)} ${P(-9, -8)} C${P(-12, -7)} ${P(-13.5, -4)} ${P(-14, 0)} Z`}
        fill={INK}
      />
    ),
    side: (
      <path
        d={`M${P(-14.2, 1)} C${P(-16, -18)} ${P(13, -20)} ${P(14.6, -3)} C${P(9, -10)} ${P(-1, -6)} ${P(
          -5,
          -10.5,
        )} C${P(-9, -7.5)} ${P(-12.5, -4)} ${P(-14.2, 1)} Z`}
        fill={INK}
      />
    ),
    curly: (
      <g fill={INK}>
        {[
          [-12.5, -3],
          [-11.5, -9.5],
          [-6.5, -13.8],
          [0, -15],
          [6.5, -13.8],
          [11.5, -9.5],
          [12.5, -3],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={r2(x + cx * k)} cy={r2(y + cy * k)} r={r2(4.4 * k)} />
        ))}
        <path d={`M${P(-12, -6)} C${P(-6, -12)} ${P(6, -12)} ${P(12, -6)} L${P(12, -9)} L${P(-12, -9)} Z`} />
      </g>
    ),
    long: (
      <path
        d={`M${P(-15.5, 19)} C${P(-19, -21)} ${P(19, -21)} ${P(15.5, 19)} L${P(10.5, 19)} C${P(11.5, 6)} ${P(
          11,
          -5,
        )} ${P(6, -7)} C${P(1, -9)} ${P(-5, -8)} ${P(-9, -4)} C${P(-11.5, 1)} ${P(-11, 10)} ${P(-10.5, 19)} Z`}
        fill={INK}
      />
    ),
    bun: (
      <g fill={INK}>
        <path
          d={`M${P(-14, -1)} C${P(-14.5, -16.5)} ${P(14.5, -16.5)} ${P(14, -1)} C${P(9, -8)} ${P(-9, -8)} ${P(-14, -1)} Z`}
        />
        <circle cx={x} cy={r2(y - 17.5 * k)} r={r2(4.8 * k)} />
      </g>
    ),
    mohawk: (
      <path
        d={`M${P(-3, -12.5)} C${P(-5, -20)} ${P(-1, -26)} ${P(1.5, -29)} C${P(3.5, -24)} ${P(5, -18)} ${P(
          3.2,
          -12.5,
        )} C${P(1, -13.6)} ${P(-1, -13.6)} ${P(-3, -12.5)} Z`}
        fill={INK}
      />
    ),
    fluffy: (
      <g fill={INK}>
        <path
          d={`M${P(-14.4, 2)} C${P(-17.5, -14)} ${P(-8, -21.5)} ${P(1, -20.5)} C${P(10, -21)} ${P(17.5, -13)} ${P(
            14.4,
            1,
          )} C${P(12.5, -5)} ${P(9.5, -7.5)} ${P(6, -6.5)} C${P(4, -9.5)} ${P(0, -10)} ${P(-2.5, -7)} C${P(
            -5.5,
            -10,
          )} ${P(-10, -8)} ${P(-11, -4.5)} C${P(-12.8, -3)} ${P(-13.8, -1)} ${P(-14.4, 2)} Z`}
        />
        <path
          d={`M${P(-2, -19.5)} C${P(1, -26)} ${P(8, -25.5)} ${P(9, -21)} C${P(6, -23)} ${P(2, -22)} ${P(-2, -19.5)} Z`}
        />
      </g>
    ),
    bald: null,
    cap: (
      <g fill={INK}>
        <path
          d={`M${P(-14, -2)} C${P(-14, -18)} ${P(14, -18)} ${P(14, -2)} C${P(8, -5)} ${P(-8, -5)} ${P(-14, -2)} Z`}
        />
        <path
          d={`M${P(5 * dir, -4)} C${P(14 * dir, -6)} ${P(21 * dir, -5)} ${P(22 * dir, -2)} C${P(16 * dir, -1)} ${P(
            10 * dir,
            -1.5,
          )} ${P(5 * dir, -1)} Z`}
        />
      </g>
    ),
  };

  const ear = (side: number) => (
    <path
      d={`M${P(side * 13.6, -2)} C${P(side * 18, -3)} ${P(side * 18, 6)} ${P(side * 13.4, 5)}`}
      fill={PAPER}
      stroke={INK}
      strokeWidth={line}
    />
  );

  return (
    <g>
      {hair === "long" && hairShape.long}
      {ear(-1)}
      {ear(1)}
      <circle cx={r2(x)} cy={r2(y)} r={r2(r)} fill={PAPER} stroke={INK} strokeWidth={line} />
      {facial === "full" && (
        <path
          d={`M${P(-13.6, 1)} C${P(-14, 17)} ${P(-6, 21)} ${P(0, 21)} C${P(6, 21)} ${P(14, 17)} ${P(13.6, 1)} C${P(
            10,
            6.5,
          )} ${P(5, 5)} ${P(0, 5.5)} C${P(-5, 5)} ${P(-10, 6.5)} ${P(-13.6, 1)} Z`}
          fill={INK}
        />
      )}
      {facial === "young" && (
        <path
          d={`M${P(-13.7, 2)} C${P(-13, 11)} ${P(-7, 16.5)} ${P(0, 16.5)} C${P(7, 16.5)} ${P(13, 11)} ${P(13.7, 2)} C${P(
            12,
            6,
          )} ${P(10, 9)} ${P(7.5, 10.5)} C${P(5, 12.3)} ${P(-5, 12.3)} ${P(-7.5, 10.5)} C${P(-10, 9)} ${P(-12, 6)} ${P(
            -13.7,
            2,
          )} Z M${P(-3.4, 6.6)} C${P(-1.5, 5.6)} ${P(1.5, 5.6)} ${P(3.4, 6.6)} C${P(1.5, 7.2)} ${P(-1.5, 7.2)} ${P(-3.4, 6.6)} Z`}
          fill={INK}
        />
      )}
      {facial === "mustache" && (
        <path
          d={`M${P(-5, 6.4)} C${P(-3, 4.2)} ${P(-0.5, 4.6)} ${P(0, 5.6)} C${P(0.5, 4.6)} ${P(3, 4.2)} ${P(
            5,
            6.4,
          )} C${P(2.5, 7.4)} ${P(-2.5, 7.4)} ${P(-5, 6.4)} Z`}
          fill={INK}
        />
      )}
      {facial === "stubble" && (
        <g fill={INK}>
          {[
            [-9, 8],
            [-6, 10.5],
            [-2.5, 12],
            [2.5, 12],
            [6, 10.5],
            [9, 8],
            [-4, 9],
            [4, 9],
            [0, 10.4],
          ].map(([sx, sy], i) => (
            <circle key={i} cx={r2(x + sx * k)} cy={r2(y + sy * k)} r={r2(0.55 * k)} />
          ))}
        </g>
      )}
      {hair !== "long" && hairShape[hair]}
      {hair === "long" && (
        <path
          d={`M${P(-12.5, -3)} C${P(-9, -14)} ${P(9, -14)} ${P(12.5, -3)} C${P(7, -8)} ${P(-2, -8)} ${P(-12.5, -3)} Z`}
          fill={INK}
        />
      )}
      <g className="sc-blink">
        <circle
          cx={r2(x + (-4.6 + lx) * k)}
          cy={r2(y + 0.8 * k)}
          r={r2((facial === "young" ? 1.75 : 1.25) * k)}
          fill={INK}
        />
        <circle
          cx={r2(x + (4.6 + lx) * k)}
          cy={r2(y + 0.8 * k)}
          r={r2((facial === "young" ? 1.75 : 1.25) * k)}
          fill={INK}
        />
        {facial === "young" && (
          <g fill={PAPER}>
            <circle cx={r2(x + (-4 + lx) * k)} cy={r2(y + 0.2 * k)} r={r2(0.55 * k)} />
            <circle cx={r2(x + (5.2 + lx) * k)} cy={r2(y + 0.2 * k)} r={r2(0.55 * k)} />
          </g>
        )}
      </g>
      <path
        d={`M${P(0.4 + lx, 2.2)} C${P(1.8 + lx, 3.8)} ${P(1.4 + lx, 5)} ${P(-0.6 + lx, 5)}`}
        fill="none"
        stroke={faceInk}
        strokeWidth={line * 0.85}
        strokeLinecap="round"
      />
      {mouth === "smile" && (
        <path
          d={`M${P(-2.6 + lx, 8)} Q${P(lx, 9.8)} ${P(2.6 + lx, 8)}`}
          fill="none"
          stroke={faceInk}
          strokeWidth={line * 0.9}
          strokeLinecap="round"
        />
      )}
      {mouth === "open" && (
        <path d={`M${P(-2.6 + lx, 7.6)} Q${P(lx, 12)} ${P(2.6 + lx, 7.6)} Z`} fill={faceInk} />
      )}
      {mouth === "flat" && (
        <path
          d={`M${P(-2 + lx, 8.4)} L${P(2 + lx, 8.4)}`}
          stroke={faceInk}
          strokeWidth={line * 0.9}
          strokeLinecap="round"
        />
      )}
      {accessory === "glasses" && (
        <g fill="none" stroke={INK} strokeWidth={line}>
          <circle cx={r2(x + (-5 + lx) * k)} cy={r2(y + 0.8 * k)} r={r2(3.9 * k)} />
          <circle cx={r2(x + (5 + lx) * k)} cy={r2(y + 0.8 * k)} r={r2(3.9 * k)} />
          <path d={`M${P(-1.1 + lx, 0.4)} Q${P(lx, -0.6)} ${P(1.1 + lx, 0.4)}`} />
          <path d={`M${P(-8.9 + lx, 0)} L${P(-13.4, -1)} M${P(8.9 + lx, 0)} L${P(13.4, -1)}`} />
        </g>
      )}
      {accessory === "earring" && (
        <circle
          cx={r2(x - 15.4 * k)}
          cy={r2(y + 7 * k)}
          r={r2(1.3 * k)}
          fill="none"
          stroke={INK}
          strokeWidth={line}
        />
      )}
      {accessory === "headphones" && (
        <g>
          <path
            d={`M${P(-15.5, 1)} C${P(-17, -21)} ${P(17, -21)} ${P(15.5, 1)}`}
            fill="none"
            stroke={INK}
            strokeWidth={line * 2}
          />
          <rect
            x={r2(x - 18 * k)}
            y={r2(y - 3.5 * k)}
            width={r2(5 * k)}
            height={r2(9 * k)}
            rx={r2(2.2 * k)}
            fill={INK}
          />
          <rect
            x={r2(x + 13 * k)}
            y={r2(y - 3.5 * k)}
            width={r2(5 * k)}
            height={r2(9 * k)}
            rx={r2(2.2 * k)}
            fill={INK}
          />
        </g>
      )}
    </g>
  );
}

export type PersonProps = {
  /** Hip position */
  x: number;
  y: number;
  /** 1 faces right, -1 faces left */
  dir?: 1 | -1;
  s?: number;
  /** Torso lean forward, degrees */
  lean?: number;
  /** [shoulder, elbow] degrees. 0 = hanging down, + = forward. Elbow bends forward. */
  front?: [number, number];
  back?: [number, number];
  /** [hip, knee] degrees. 0 = straight down, + = forward. Knee bends backward. */
  frontLeg?: [number, number];
  backLeg?: [number, number];
  hair?: Hair;
  accessory?: Accessory;
  facial?: Facial;
  shirt?: string;
  pants?: string;
  frontAnim?: Anim;
  backAnim?: Anim;
  walk?: boolean;
  bob?: boolean;
  /** Something in the front hand: gets the hand position */
  holding?: (hx: number, hy: number) => React.ReactNode;
  /** Something behind the body (backpack): gets the shoulder centre */
  behind?: (sx: number, sy: number) => React.ReactNode;
  mouth?: "smile" | "open" | "flat";
  look?: number;
  /** Ignored: characters stand on the page with no backdrop */
  halo?: string;
  opacity?: number;
};

export function Person({
  x,
  y,
  dir = 1,
  s = 1,
  lean = 0,
  front = [8, 14],
  back = [-8, 12],
  frontLeg = [4, 0],
  backLeg = [-4, 0],
  hair = "short",
  accessory = "none",
  facial = "none",
  shirt = PAPER,
  pants = INK,
  frontAnim,
  backAnim,
  walk,
  bob,
  holding,
  behind,
  mouth,
  look = 0,
  halo,
  opacity,
}: PersonProps) {
  x = r2(x);
  y = r2(y);
  const L = {
    torso: 34 * s,
    upper: 18 * s,
    fore: 16 * s,
    thigh: 23 * s,
    shin: 22 * s,
    head: 19 * s,
  };
  const line = 1.5 * Math.max(0.6, s);
  const [sx, sy] = joint(x, y, 180 - lean, L.torso, dir);
  const hipW = 11 * s;
  const shW = 13 * s;
  const fsx = r2(sx + dir * 7.5 * s);
  const bsx = r2(sx - dir * 7.5 * s);
  const shy = r2(sy + 4 * s);

  const fe = joint(fsx, shy, front[0], L.upper, dir);
  const fh = joint(fe[0], fe[1], front[0] + front[1], L.fore, dir);
  const be = joint(bsx, shy, back[0], L.upper, dir);
  const bh = joint(be[0], be[1], back[0] + back[1], L.fore, dir);

  const fhx = r2(x + dir * 5.5 * s);
  const bhx = r2(x - dir * 5 * s);
  const fk = joint(fhx, y, frontLeg[0], L.thigh, dir);
  const ff = joint(fk[0], fk[1], frontLeg[0] - frontLeg[1], L.shin, dir);
  const bk = joint(bhx, y, backLeg[0], L.thigh, dir);
  const bf = joint(bk[0], bk[1], backLeg[0] - backLeg[1], L.shin, dir);

  const [hx, hy] = joint(sx, sy, 180 - lean * 0.6, L.head + 5 * s, dir);

  const armW = 5.2 * s;
  const legW = 6.8 * s;
  const shoe = (f: [number, number]) => (
    <path
      d={`M${r2(f[0] - dir * 3.5 * s)} ${r2(f[1] + 3 * s)} C${r2(f[0] - dir * 4 * s)} ${r2(f[1] - 3 * s)} ${r2(
        f[0] + dir * 6 * s,
      )} ${r2(f[1] - 3.5 * s)} ${r2(f[0] + dir * 8.5 * s)} ${r2(f[1] + 2 * s)} L${r2(f[0] + dir * 8.5 * s)} ${r2(
        f[1] + 3 * s,
      )} Z`}
      fill={INK}
      stroke={INK}
      strokeWidth={line}
      strokeLinejoin="round"
    />
  );
  const hand = (h: [number, number]) => (
    <circle cx={h[0]} cy={h[1]} r={r2(3.3 * s)} fill={PAPER} stroke={INK} strokeWidth={line} />
  );
  const origin = (cx: number, cy: number): React.CSSProperties => ({ transformOrigin: `${cx}px ${cy}px` });

  return (
    <g className={bob ? "sc-bob" : undefined} opacity={opacity}>
      {behind?.(sx, sy)}
      <g className={backAnim ? `sc-${backAnim}` : undefined} style={backAnim ? origin(bsx, shy) : undefined}>
        <Tube pts={[[bsx, shy], be, bh]} w={armW} fill={shirt} line={line} />
        {hand(bh)}
      </g>
      <g className={walk ? "sc-walk-b" : undefined} style={walk ? origin(bhx, y) : undefined}>
        <Tube pts={[[bhx, y], bk, bf]} w={legW} fill={pants} line={line} />
        {shoe(bf)}
      </g>
      <g className={walk ? "sc-walk-f" : undefined} style={walk ? origin(fhx, y) : undefined}>
        <Tube pts={[[fhx, y], fk, ff]} w={legW} fill={pants} line={line} />
        {shoe(ff)}
      </g>
      <path
        d={`M${r2(sx - shW)} ${r2(sy + 5 * s)} Q${sx} ${r2(sy - 2 * s)} ${r2(sx + shW)} ${r2(sy + 5 * s)} L${r2(
          x + hipW,
        )} ${r2(y + 1 * s)} L${r2(x - hipW)} ${r2(y + 1 * s)} Z`}
        fill={shirt}
        stroke={INK}
        strokeWidth={line}
        strokeLinejoin="round"
      />
      <path
        d={`M${r2(sx - 4 * s)} ${r2(sy + 0.5 * s)} Q${sx} ${r2(sy + 5 * s)} ${r2(sx + 4 * s)} ${r2(
          sy + 0.5 * s,
        )} M${sx} ${r2(sy + 3.5 * s)} L${r2((sx + x) / 2)} ${r2((sy + y) / 2 + 4 * s)}`}
        fill="none"
        stroke={INK}
        strokeWidth={line}
        strokeLinecap="round"
      />
      <path
        d={`M${r2(x - hipW)} ${r2(y - 3 * s)} L${r2(x + hipW)} ${r2(y - 3 * s)} L${r2(x + hipW + 0.5 * s)} ${r2(
          y + 2 * s,
        )} L${r2(x - hipW - 0.5 * s)} ${r2(y + 2 * s)} Z`}
        fill={pants}
        stroke={INK}
        strokeWidth={line}
        strokeLinejoin="round"
      />
      <path
        d={`M${r2(sx - 3 * s)} ${r2(sy + 1 * s)} L${r2(hx - 3 * s)} ${r2(hy + L.head - 2 * s)} M${r2(
          sx + 3 * s,
        )} ${r2(sy + 1 * s)} L${r2(hx + 3 * s)} ${r2(hy + L.head - 2 * s)}`}
        stroke={INK}
        strokeWidth={line}
      />
      <Head
        x={hx}
        y={hy}
        r={L.head}
        hair={hair}
        accessory={accessory}
        facial={facial}
        mouth={mouth}
        look={look}
        dir={dir}
      />
      <g
        className={frontAnim ? `sc-${frontAnim}` : undefined}
        style={frontAnim ? origin(fsx, shy) : undefined}
      >
        <Tube pts={[[fsx, shy], fe, fh]} w={armW} fill={shirt} line={line} />
        {holding?.(fh[0], fh[1])}
        {hand(fh)}
      </g>
    </g>
  );
}

export function Ground({ y, x1, x2 }: { y: number; x1: number; x2: number }) {
  const w = x2 - x1;
  return (
    <path
      d={`M${x1} ${y} C${x1 + w * 0.25} ${y - 1.5} ${x1 + w * 0.5} ${y + 1.5} ${x1 + w * 0.75} ${y - 1} S${
        x2 - 10
      } ${y + 1} ${x2} ${y}`}
      fill="none"
      stroke={INK}
      strokeWidth={1.5}
      strokeLinecap="round"
    />
  );
}

export function Steam({ x, y }: { x: number; y: number }) {
  return (
    <g fill="none" stroke={INK} strokeWidth={1.3} strokeLinecap="round">
      {[0, 5].map((dx, i) => (
        <path
          key={dx}
          className="sc-steam"
          style={{ animationDelay: `${i * 0.7}s` }}
          d={`M${r2(x + dx)} ${r2(y)} c-2.5 -3.5 2.5 -5 0 -8.5 c-2.5 -3.5 2.5 -5 0 -8.5`}
        />
      ))}
    </g>
  );
}

export function Mug({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  x = r2(x);
  y = r2(y);
  return (
    <g strokeWidth={1.5} stroke={INK} strokeLinejoin="round">
      <path d={`M${r2(x + 7 * s)} ${r2(y - 8 * s)} c5 0 5 6 0 6`} fill="none" />
      <path
        d={`M${r2(x - 7 * s)} ${r2(y - 12 * s)} L${r2(x + 8 * s)} ${r2(y - 12 * s)} L${r2(x + 6.5 * s)} ${y} L${r2(
          x - 5.5 * s,
        )} ${y} Z`}
        fill={PAPER}
      />
    </g>
  );
}

export function Plant({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={INK} strokeWidth={1.5} strokeLinejoin="round">
      {[
        [-12, -30, -4],
        [0, -40, 0],
        [12, -28, 4],
        [-5, -36, -2],
        [7, -37, 2],
      ].map(([dx, dy, tilt], i) => (
        <path
          key={i}
          d={`M${x} ${y - 18} Q${x + dx * 0.4 + tilt} ${y - 18 + dy * 0.6} ${x + dx} ${y - 18 + dy} Q${
            x + dx * 0.9 - tilt
          } ${y - 18 + dy * 0.5} ${x} ${y - 18}`}
          fill={INK}
        />
      ))}
      <path d={`M${x - 11} ${y - 20} L${x + 11} ${y - 20} L${x + 8} ${y} L${x - 8} ${y} Z`} fill={PAPER} />
    </g>
  );
}
