import React from "react";
import { gold, ink, yellow, mint, peach, blue, paper, repeat, tr } from "../scene";

export const cue = (name: string) => "cue cue-" + name;
export function Stage({ id, children }) {
  return (
    <g className={cue(id)} data-story={id}>
      {children}
    </g>
  );
}
export function Talk({ x, y, words, color = paper, size = 17 }) {
  const w = Math.max(60, words.length * size * 0.62 + 24);
  return (
    <g transform={tr(x, y)}>
      <path
        d={`M-8 -7l-7 8 26-8H${w / 2 - 13}q13 0 13-13v-13q0-12-13-12H${13 - w / 2}q-13 0-13 12v13q0 13 13 13Z`}
        fill={color}
        strokeWidth="2.1"
      />
      <text x="0" y="-20" fontSize={size} textAnchor="middle">
        {words}
      </text>
    </g>
  );
}
export function Bug() {
  return (
    <g>
      <g className="feet" strokeWidth="1.8">
        <path d="M-8 4l-5 7m11-5-2 5m9-6 3 6" />
      </g>
      <path d="M9-2q4-12 9-10m-12 7q-1-10 3-12" strokeWidth="1.7" />
      <circle cx="9" r="7" fill={ink} />
      <circle cx="12" cy="-1" r="1.7" stroke="none" fill="white" />
      <ellipse cx="-3" cy="-1" rx="11" ry="9" fill="#ff8871" />
      <path strokeWidth="4.4" d="M-8 0h.1m6-5h.1m3 7h.1" />
    </g>
  );
}
export function Parcel({ label = "pkg", fill = peach }) {
  return (
    <g>
      <rect width="74" height="58" x="-37" y="-58" rx="4" fill={fill} />
      <path d="M-37-45h74M-9-58v20l9-3 9 3v-20" fill={yellow} />
      <text y="-14" textAnchor="middle" fontSize="17">
        {label}
      </text>
    </g>
  );
}
export function Drone() {
  return (
    <g>
      <path d="M-16-10l-30-13m62 13 30-13M-46-22v-10m92 0v10" strokeWidth="5" />
      {[-46, 46].map((x) => (
        <g key={x} transform={tr(x, -33)}>
          <ellipse className="rotor" rx="23" ry="3" fill={ink} />
        </g>
      ))}
      <rect x="-28" y="-23" width="56" height="26" rx="11" fill={mint} />
      <rect x="-18" y="-17" width="35" height="14" rx="7" fill={ink} />
      <path className="sc-blink" d="M-7-12v4m14-4v4" strokeWidth="4" stroke={yellow} />
    </g>
  );
}
export function Balloons() {
  return (
    <g>
      {[
        [-26, -58, peach],
        [27, -59, blue],
        [0, -78, gold],
      ].map(([x, y, color]) => (
        <g key={x}>
          <path d={"M0 0L" + x + " " + y} strokeWidth="1.6" />
          <g transform={tr(x, y)}>
            <ellipse rx="18" ry="24" fill={String(color)} />
            <path d="M-11-4q0-8 7-13" stroke={paper} strokeWidth="4" />
            <path d="M0 24l-3 5h6Z" fill={ink} />
          </g>
        </g>
      ))}
    </g>
  );
}
export function Burst({ x, y }) {
  return (
    <g transform={tr(x, y)}>
      <g className="rays">
        {repeat(10, (i) => (
          <path
            d="M0-20v-13"
            transform={"rotate(" + 36 * i + ")"}
            strokeWidth="4"
            stroke={i % 2 ? gold : ink}
          />
        ))}
      </g>
    </g>
  );
}
export function art(id: string) {
  return <use href={"#" + id} />;
}
export function Drawings() {
  return (
    <defs>
      <g id="beetle">
        <Bug />
      </g>
      <g id="quad">
        <Drone />
      </g>
      <g id="bunch">
        <Balloons />
      </g>
      <path id="love" d="M0 12C-26-6-9-18 0-7C9-18 26-6 0 12Z" fill="#ff9389" />
      <path id="glint" d="M0-12Q2-2 10 0Q2 2 0 12Q-2 2-10 0Q-2-2 0-12Z" fill={gold} />
    </defs>
  );
}
export const propStyles = `
.rotor{animation:rotateRotor .09s linear alternate infinite}
@keyframes rotateRotor{to{transform:scaleX(.1)}}
.rays{animation:rays .72s ease-out infinite}
@keyframes rays{0%{opacity:0;transform:scale(.45)}25%{opacity:1}100%{opacity:0;transform:scale(1.42)}}
.bob{animation:bob .87s ease-in-out alternate infinite}
@keyframes bob{to{transform:translateY(-5px)}}
.pop{animation:pop 8s ease-in-out infinite}
@keyframes pop{0%,55%,95%,100%{opacity:0;transform:translateY(8px)}60%,86%{opacity:1;transform:none}}
`;
