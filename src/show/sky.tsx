import React from "react";
import { Stage, art } from "./props";
import { paper, mint, gold, blue, peach, ink, yellow, lilac, delay, repeat, tr } from "../scene";
import { motion, windowed } from "./motion";
export const skyStyles = [
  motion("airway", [
    [0, -210, 27],
    [35, 285, 28, -1],
    [60, 660, 23, 1],
    [100, 1250, 28],
  ]),
  motion("glide", [
    [0, 1040, 107],
    [20, 822, 16, 12],
    [50, 500, 30, -6],
    [85, 92, 46, -22],
    [100, -115, 201, -51],
  ]),
  motion("driftCloud", [
    [0, 1207, 28],
    [100, -181, 28],
  ]),
  motion(
    "kiteLine",
    [
      [0, -45, 160, 0, 0],
      [18, 74, 88, 12, 0.85],
      [42, 103, 34, -8],
      [65, 46, 45, -16],
      [93, 26, 180, 3, 0],
      [100, -45, 180, 0, 0],
    ],
    "ease-in-out",
  ),
  windowed("shower", 1, 97, 11),
  windowed("nightfall", 1, 99, 21),
  `.feather{animation:flap .48s ease-in-out infinite alternate}
 @keyframes flap{to{transform:scaleY(-.68)}}
 .rainStrip{animation:wet .74s linear infinite}
 @keyframes wet{to{stroke-dashoffset:-79}}
 .streak{animation:streak 3.96s linear infinite;opacity:0}
 @keyframes streak{0%,61%{transform:translateX(0);opacity:0}65%{opacity:1}100%{transform:translate(-590px,61px);opacity:0}}
 .rollLeaf{animation:rollLeaf 2.65s ease-in infinite;opacity:0}
 @keyframes rollLeaf{0%{opacity:0}25%{opacity:1;transform:translate(38px,50px) rotate(-198deg)}52%{transform:translate(-8px,145px) rotate(45deg)}88%{opacity:.9}100%{transform:translate(30px,386px) rotate(380deg);opacity:0}}
 .ascend{animation:ascend 8s ease-in-out infinite}
 @keyframes ascend{from{transform:translate(916px,470px)}to{transform:translate(922px,-70px)}}`,
].join("");
export function Sky() {
  return (
    <g fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <Stage id="dusk">
        <g className="nightfall">
          <rect width="1000" height="438" rx="18" fill="#456077" stroke="none" />
          <path d="M903 33q-16 36 23 31-23 30-43 4-16-25 20-35" fill={yellow} />
          {repeat(58, (i) => (
            <g transform={tr((i * 139 + 7) % 997, 13 + ((i * 61 + 9) % 341))}>
              <circle
                className="spark"
                r={i % 3 === 0 ? 3 : 1.7}
                fill={paper}
                stroke="none"
                style={delay(i * 0.19)}
              />
            </g>
          ))}
        </g>
      </Stage>
      <Stage id="rain">
        <g className="shower">
          {repeat(54, (i) => (
            <path
              d={`M${i * 21} 0l-86 367`}
              className="rainStrip"
              stroke="#83afbf"
              strokeDasharray="14 65"
              style={delay(0.197 * i)}
            />
          ))}
        </g>
      </Stage>
      <Stage id="shoot">
        <g className="streak" transform="translate(989 5)">
          <path d="M987 5l114-15" stroke={gold} strokeWidth="5" />
          <g transform="translate(986 5)">{art("glint")}</g>
        </g>
      </Stage>
      <Stage id="leaves">
        {repeat(13, (i) => (
          <g transform={tr(i % 2 ? 47 + i * 8 : 814 + i * 14, 0)}>
            <path
              className="rollLeaf"
              d="M-9-7Q9-10 8 7Q-5 10-9-7Z"
              style={{ animationDelay: i * 0.36 + "s" }}
              fill={i % 2 ? gold : mint}
              strokeWidth="1.3"
            />
          </g>
        ))}
      </Stage>
      <Stage id="flock">
        <g className="airway">
          {repeat(6, (i) => (
            <g transform={tr(i * 35, Math.abs(i - 3) * 5 - 5)}>
              <path className="feather" style={delay(i * 0.22)} d="M-12-5Q-4-6 0 1Q3-7 11-6" />
            </g>
          ))}
        </g>
      </Stage>
      <Stage id="paper">
        <g className="glide">
          <path d="M-28 0L24-13 12 3 21 15Z" fill={paper} />
          <path d="M-28 0L12 3 21 15" fill={blue} />
          <path d="M39 0h81" strokeDasharray="5 8" />
        </g>
      </Stage>
      <Stage id="wind">
        <g className="airway">
          <path
            d="M-120 0H0a10 10 0 1 0-10-10M-92 8h63a7 7 0 1 1-7 7M-65-8h30"
            stroke="#679889"
            strokeWidth="3"
          />
        </g>
      </Stage>
      <Stage id="clouds">
        <g className="driftCloud">
          {repeat(3, (i) => (
            <path
              d="M-28 3Q-30-9-15-7Q-3-30 14-6Q31-8 31 5Q30 13 19 12H-18Q-27 12-28 3Z"
              transform={tr(i * 73, -3 + (i % 2) * 7)}
              fill={paper}
            />
          ))}
        </g>
      </Stage>
      <Stage id="balloon">
        <g className="ascend">
          <path d="M-13 26L-9 46h18l4-20" fill={peach} />
          <circle r="32" fill={gold} />
          <ellipse rx="16" ry="32" fill={yellow} />
          <path d="M-10 43h20v11h-20Z" fill={peach} />
        </g>
      </Stage>
      <Stage id="kite">
        <g className="kiteLine">
          <path d="M0-24L23-4 0 29-23-4Z" fill={peach} />
          <path d="M0-24V29L-23-4Z" fill={gold} />
          <path d="M-22-4H22M0 28q-23 17-9 33t-7 28" strokeWidth="1.6" />
        </g>
      </Stage>
      <Stage id="comet">
        <g className="glide">
          <path d="M4 0l154-4M10-5l70-9M9 4l94 7" stroke={gold} strokeWidth="3" />
          <circle r="9" fill={yellow} />
        </g>
      </Stage>
      <Stage id="biplane">
        <g className="airway">
          <path d="M-41 0l-30 10h-109l10-12-10-12h109Z" fill={yellow} />
          <text x="-123" y="3" fontSize="14" textAnchor="middle">
            hello world
          </text>
          <path d="M-37 0l-9-13h11l10 10h41q14 0 15 9-44 10-68-6Z" fill={peach} />
          <path d="M-9-16h29M-5-15v13m20-13v13m-23 12h31" strokeWidth="3" />
          <g transform="translate(32 4) rotate(90)">
            <ellipse className="rotor" rx="13" ry="2" fill={ink} />
          </g>
        </g>
      </Stage>
    </g>
  );
}
