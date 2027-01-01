import React from "react";
import { Stage, Talk, art } from "./props";
import { motion, windowed } from "./motion";
import { gold, paper, mint, ink, blue, peach } from "../scene";

export const bugStyles = [
  motion("breakout", [
    [0, 309, 245, 0, 0],
    [4, 309, 245],
    [26, 540, 241, 0, 1.1],
    [39, 692, 235, 0],
    [48, 722, 283, 72],
    [57, 711, 324, 153],
    [60, 683, 344, 180],
    [70, 570, 308, 180],
    [82, 290, 329, 180],
    [100, -50, 305, 180],
  ]),
  motion("parabug", [
    [0, 450, 198, 0, 0],
    [6, 450, 250, 0, 0.9],
    [19, 490, 279, -11, 1],
    [33, 573, 281, 10],
    [47, 620, 269, -16],
    [63, 660, 241],
    [71, 671, 211, -30],
    [78, 736, 166, 12],
    [84, 781, 201, 48],
    [94, 781, 201, 56],
    [100, 781, 201, 56, 0],
  ]),
  windowed("canopy", 4, 50, 5),
  windowed("words", 81, 99),
  windowed("reaction", 35, 63, 7),
  `.catcher{transform-origin:881px 354px;animation:waiter 6.5s ease-in-out infinite}
 @keyframes waiter{0%,100%{transform:none}50%{transform:rotate(1.7deg)}}
 .leapCatch{transform-origin:881px 354px;animation:leapCatch 8s ease-in-out infinite}
 @keyframes leapCatch{0%,51%,81%,100%{transform:none}60%{transform:translateX(6px) scaleY(.89)}71%{transform:translate(-12px,-29px) rotate(-4deg)}77%{transform:scaleY(.92)}86%{transform:rotate(-2deg)}}
 .stackBug{animation:stackBug 8s linear infinite}
 @keyframes stackBug{0%,58%{transform:translateY(-38px)}75%,100%{transform:translateY(-20px)}}`,
].join("");
export function Bugs() {
  return (
    <>
      <Stage id="net">
        <g className="bug">{art("beetle")}</g>
        <g className="words">
          <Talk x={896} y={163} words="Fixed!" />
        </g>
      </Stage>
      <Stage id="sneeze">
        <g className="bug">
          {art("beetle")}
          <g transform="translate(0 -20) scale(.79)">{art("beetle")}</g>
          <g className="stackBug">
            <g transform="scale(.62)">{art("beetle")}</g>
          </g>
        </g>
        <g className="words">
          <Talk x={896} y={163} words="Three?!" />
        </g>
      </Stage>
      <Stage id="chute">
        <g className="parabug">
          <g className="canopy">
            <path d="M-38-30Q0-73 38-30Q14-40 0-30q-18-11-38 0Z" fill={peach} />
            <path d="M-38-30L0 0 38-30M0-30V0" strokeWidth="1.5" />
          </g>
          {art("beetle")}
        </g>
        <g className="words">
          <Talk x={896} y={163} words="Got it!" />
        </g>
      </Stage>
      <Stage id="escape">
        <g className="breakout">{art("beetle")}</g>
        <g className="words">
          <Talk x={896} y={163} words="oops..." />
        </g>
      </Stage>
    </>
  );
}
export function Reactions() {
  return (
    <g className="reaction">
      <g transform="translate(870 154)">
        <g className="bob">
          <Stage id="heart">{art("love")}</Stage>
          <Stage id="star">{art("glint")}</Stage>
          <Stage id="wink">
            <path d="M-8-6l-9-12m20 9 2-13m11 19 11-9" strokeWidth="3" />
          </Stage>
          <Stage id="hmm">
            <text fontSize="29" transform="rotate(-18)">
              ?
            </text>
          </Stage>
          <Stage id="smile">
            <path d="M-8 0q9 12 17-1" strokeWidth="3" />
            <path d="M-10-6v-2M8-7v-2" strokeWidth="4" />
          </Stage>
          <Stage id="music">
            <path d="M-2 0v-15l14-5v14" strokeWidth="3" />
            <ellipse cx="-5" rx="5" ry="3" fill={ink} />
            <ellipse cx="9" cy="-5" rx="5" ry="3" fill={ink} />
          </Stage>
          <Stage id="light">
            <path d="M0-20L-12 1H-2L-6 12 9-6H0Z" fill={gold} />
          </Stage>
          <Stage id="plus">
            <text fontSize="21">+1</text>
          </Stage>
        </g>
      </g>
    </g>
  );
}
