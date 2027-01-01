import React from "react";
import { actor } from "./actor";
import { Person } from "./characters";
import { paper, ink, gold, peach, yellow, me, repeat, tr, delay } from "./scene";

const interval = 2.2;
const rower = actor({
  id: "rower",
  duration: interval,
  scale: 0.86,
  hair: "cap",
  poses: [
    [
      0,
      {
        x: 426,
        y: 321,
        arm: 71,
        elbow: 48,
        back: 42,
        bend: 33,
        lean: 12,
        head: -8,
        leg: 80,
        knee: 75,
        far: 76,
        ankle: 78,
      },
    ],
    [0.45, { arm: 54, elbow: 50, back: 43, lean: 7, head: 5 }],
    [1.12, { arm: 13, elbow: 92, back: 24, bend: 51, lean: -12, head: 12 }],
    [1.48, { arm: 21, elbow: 90, lean: -9, head: 6 }],
    [1.91, { arm: 58, elbow: 64, lean: 8, head: -5 }],
  ],
});
export const riverMotion =
  rower.css +
  `
.drift{animation:ferry 25s linear -6.5s infinite}
@keyframes ferry{from{transform:translateX(-600px)}to{transform:translateX(682px)}}
.hull{animation:rock 2.2s ease-in-out infinite;transform-origin:455px 336px}
@keyframes rock{0%,100%{transform:translateY(-2px) rotate(-1.5deg)}55%{transform:translateY(4px) rotate(1deg)}}
.oar{animation:paddle 2.2s infinite linear}
@keyframes paddle{
 0%,100%{transform:translate(464px,301px) rotate(-43deg)}
 20.45%{transform:translate(461px,305px) rotate(-25deg)}
 50.91%{transform:translate(446px,302px) rotate(32deg)}
 67.27%{transform:translate(448px,301px) rotate(44deg)}
 86.82%{transform:translate(460px,301px) rotate(-9deg)}}
.splash{animation:splash 2.2s infinite;opacity:0}
@keyframes splash{0%,46%{transform:translate(0,0) scale(.2);opacity:0}51%{opacity:1}63%{transform:translate(-13px,-12px);opacity:1}78%,100%{transform:translate(-28px,9px);opacity:0}}
.wake{animation:wake 2.2s infinite ease-out;opacity:0}
@keyframes wake{0%{transform:scale(.2);opacity:0}20%{opacity:.9}100%{transform:scale(1.2) translateX(-69px);opacity:0}}
.gull{animation:cross 16s linear infinite}
@keyframes cross{from{transform:translateX(1040px)}to{transform:translateX(-190px)}}
.wings{animation:flap .52s infinite ease-in-out alternate}
@keyframes flap{to{transform:scaleY(-.7)}}
.leap{animation:leap 8.3s infinite linear;opacity:0}
@keyframes leap{0%,12%{transform:translate(0,8px) rotate(-64deg);opacity:0}13%{opacity:1}16%{transform:translate(17px,-23px) rotate(-44deg)}20%{transform:translate(44px,-38px) rotate(-13deg)}24%{transform:translate(73px,-32px) rotate(29deg)}28%{transform:translate(96px,-6px) rotate(57deg);opacity:1}30%,100%{transform:translate(100px,9px) rotate(66deg);opacity:0}}
.fishRing{animation:ring 8.3s infinite;opacity:0}
@keyframes ring{0%,28%{transform:scale(.1);opacity:0}29%{opacity:1}40%,100%{transform:scale(2.6);opacity:0}}
`;

export function Birds() {
  return (
    <g className="gull" style={delay(5)}>
      {[
        [0, 174],
        [38, 161],
        [68, 183],
        [105, 171],
      ].map(([x, y], i) => (
        <g transform={tr(x, y)} key={x}>
          <g className="wings" style={delay(i * 0.32)}>
            <path d="M-12-7Q-4-8 0 0 5-9 13-6" strokeWidth="2.5" />
          </g>
        </g>
      ))}
    </g>
  );
}
export function River() {
  return (
    <>
      {[
        [84, 361],
        [710, 376],
        [420, 362],
      ].map(([x, y], i) => (
        <g transform={tr(x, y)} key={i}>
          <g className="leap" style={delay(i * 3.46)}>
            <path
              d="M-10 0Q1-13 14 0 1 12-10 0L-19 6l2-6-2-7Z"
              fill={i === 0 ? gold : peach}
              strokeWidth="1.8"
            />
            <circle cx="7" cy="-1" r="1.6" fill={ink} stroke="none" />
          </g>
          <g transform="translate(98 0)">
            <ellipse
              className="fishRing"
              style={delay(i * 3.46)}
              rx="13"
              ry="2"
              stroke={paper}
              strokeWidth="1.5"
            />
          </g>
        </g>
      ))}
      <g className="drift">
        <g transform="translate(380 355)">
          {repeat(3, (i) => (
            <path
              key={i}
              className="wake"
              style={delay(i * 0.73)}
              d="M-53-7q-28 5 0 9t54 6"
              stroke={paper}
              strokeWidth="3.5"
            />
          ))}
        </g>
        <g className="hull">
          {rower.node}
          <Person
            x={501}
            y={320}
            s={0.84}
            {...me}
            front={[125, 30]}
            frontAnim="wave"
            frontLeg={[80, 75]}
            backLeg={[76, 78]}
            shirt={peach}
          />
          <path d="M364 315q89 31 207 0l-23 34q-84 9-154-1z" fill={gold} />
          <path d="M380 332q76 18 177 0" strokeWidth="4" />
          <g className="oar" transform="translate(464 301) rotate(-43)">
            <path d="M0-4V59" strokeWidth="4" />
            <path d="M-2 49L-6 73Q0 79 6 73L2 49Z" fill={yellow} />
            <circle r="3" fill={paper} strokeWidth="1.6" />
          </g>
        </g>
        <g transform="translate(410 370)">
          <path d="M-4 0l-7-5M1-3v-8M6 0l6-6" className="splash" stroke={paper} strokeWidth="3" />
        </g>
      </g>
    </>
  );
}
