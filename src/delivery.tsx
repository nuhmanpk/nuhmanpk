import React from "react";
import { Head } from "./characters";
import { blue, ink, paper, gold, peach, mint, yellow, repeat, tr, delay } from "./scene";

// Drawing shared by the road stories. The parent vehicle carries the
// suspension and separate axles. The tow cable meets the bumper at (190,-29).
export const traffic = `
.cab{animation:suspension .32s ease-in-out infinite alternate;transform-origin:100px -12px}
@keyframes suspension{to{transform:translateY(-2.7px) rotate(.9deg)}}
.tyre{animation:tyre 1s infinite linear;transform-box:fill-box;transform-origin:center}
@keyframes tyre{to{transform:rotate(360deg)}}
.puff{animation:puff .98s infinite ease-out}
@keyframes puff{0%{transform:scale(.35);opacity:.85}100%{transform:translate(-70px,-16px) scale(1.65);opacity:0}}
.branch{animation:branch 3.8s linear infinite;stroke-dasharray:12 420;stroke-dashoffset:30}
@keyframes branch{to{stroke-dashoffset:-402}}
.swoosh{stroke-dasharray:180;animation:draw 8s ease-in-out infinite}
@keyframes draw{0%,86%{stroke-dashoffset:0}94%{stroke-dashoffset:-180}94.01%{stroke-dashoffset:180}100%{stroke-dashoffset:0}}
`;
export function Auto({ sign, broken = false, spare = false }) {
  return (
    <g fill="none" stroke={ink} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <g>
        {!broken && <ellipse cx="97" cy="-1" rx="115" ry="4" stroke="none" fill={ink} opacity=".22" />}
        {!broken && (
          <g transform="translate(5 -20)">
            {repeat(3, (i) => (
              <circle
                key={i}
                className="puff"
                style={delay(i * 0.33)}
                r={8 + i * 2}
                fill={paper}
                strokeWidth="1.3"
              />
            ))}
          </g>
        )}
        <g className={broken ? "stall" : "cab"}>
          {!broken && <path d="M-67-76h51M-42-62h23M-77-44h65" strokeWidth="3.3" />}
          <path d="M-5-26V-98q1-23 22-23h106q23 0 32 21l21 45 14 12v17H-5Z" fill={ink} />
          <path d="M95-105h50l22 53H95Z" fill={mint} />
          <path d="M93-106h37l9 52H93Z" fill={paper} />
          <path d="M104-53q0-19 12-19t13 16l14-4 4 12" fill={peach} />
          <Head x={119} y={-83} r={14.7} hair="curly" look={1} />
          <path d="M151-88l10 18m-11-11 8 16" stroke={paper} strokeWidth="3" />
          <path d="M-7-51h101v19h41v-19h43l14 12-2 19H-7Z" fill={gold} />
          <path d="M-5-106q3-19 29-19h103q18 1 29 19Z" fill={gold} />
          <rect x="55" y="-141" width="49" height="17" rx="4" fill={yellow} />
          <text x="79" y="-128" textAnchor="middle" fontSize="13">
            KL 10
          </text>
          <rect x="5" y="-97" width="79" height="40" rx="5" fill={yellow} />
          <text x="44" y="-73" textAnchor="middle" fontSize={sign.length > 8 ? 12 : 14}>
            {sign}
          </text>
          <path d="M1-43h85m50 0h37M-5-28h196M151-51l13-13h17" />
          <ellipse cx="182" cy="-66" rx="5" ry="8" fill={paper} />
          <rect x="184" y="-43" width="11" height="13" rx="3" fill={yellow} />
          <rect x="-9" y="-42" width="8" height="12" rx="2" fill="#ff846b" />
          <path d="M9-16a24 24 0 0 1 48 0M139-16a24 24 0 0 1 48 0" fill={ink} />
        </g>
        {spare && (
          <g transform="translate(163 -17)">
            <circle r="8" fill={blue} />
            <circle r="3" fill={ink} />
          </g>
        )}
        {(spare ? [33] : [33, 163]).map((x) => (
          <g key={x} transform={tr(x, -17)}>
            <circle r="17" fill={ink} />
            <circle r="11" fill={paper} />
            <g className={broken ? "stallTyre" : "tyre"}>
              <path d="M-9 0H9M0-9V9" strokeWidth="3" />
              <circle r="5" fill={gold} />
            </g>
          </g>
        ))}
      </g>
    </g>
  );
}
