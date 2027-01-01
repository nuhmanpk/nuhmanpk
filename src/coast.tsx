import React from "react";
import { Person } from "./characters";
import {
  ink,
  paper,
  gold,
  blue,
  peach,
  mint,
  lilac,
  yellow,
  Text,
  Scene,
  Icon,
  tr,
  repeat,
  delay,
  me,
} from "./scene";

function Palm({ x, y, s }) {
  return (
    <g transform={tr(x, y) + " scale(" + s + ")"}>
      <path d="M-11 0q29-91 9-169h7Q31-80 6 0Z" fill={ink} />
      <g className="fronds" fill={ink}>
        {repeat(6, (i) => (
          <path
            transform={"rotate(" + [-58, -20, 20, 153, 195, 228][i] + " 0 -169)"}
            d={
              i < 3
                ? "M0-169q59-48 112 20-28-14-42-11l-11-9 3 9q-27-13-62-9"
                : "M0-169q45 45 105-5-22 11-42 6l-10 6 3-7q-31 9-56 0"
            }
          />
        ))}
      </g>
      <circle cy="-162" r="8" fill={gold} />
      <circle cx="11" cy="-167" r="7" fill={peach} />
    </g>
  );
}
export function Coast() {
  const flight =
    "M325 215 C410 128 457 217 521 222 C547 212 581 146 545 147 C532 147 524 157 521 170 C517 157 506 147 494 147 C455 149 502 217 521 222 C582 246 750 172 800 100 Q840 18 1058 45";
  return (
    <Scene
      height={311}
      bg="#e2e9e4"
      title="Thanks for stopping by. Say hello from wherever you are."
      css={`
        .fronds {
          transform-origin: 0 -169px;
          animation: breeze 4s ease-in-out infinite alternate;
        }
        @keyframes breeze {
          to {
            transform: rotate(-6deg);
          }
        }
        .beam {
          animation: beam 6s infinite alternate;
          transform-origin: 873px 151px;
        }
        @keyframes beam {
          0%,
          100% {
            opacity: 0.2;
            transform: scaleX(0.2);
          }
          50% {
            opacity: 0.8;
            transform: scaleX(1);
          }
        }
        .plane {
          offset-path: path("${flight}");
          offset-anchor: 0px 0px;
          animation: air 9s -1s cubic-bezier(0.28, 0.12, 0.58, 0.93) infinite;
        }
        @keyframes air {
          0% {
            offset-distance: 0%;
            opacity: 0;
          }
          4% {
            opacity: 1;
          }
          90%,
          100% {
            offset-distance: 100%;
          }
        }
        .trail {
          stroke-dasharray: 1 1;
          animation: write 9s -1s cubic-bezier(0.28, 0.12, 0.58, 0.93) infinite;
        }
        @keyframes write {
          0% {
            stroke-dashoffset: 1;
            opacity: 0;
          }
          6%,
          74% {
            opacity: 1;
          }
          90%,
          100% {
            stroke-dashoffset: 0;
            opacity: 0;
          }
        }
        .signal {
          animation: signal 2s ease-out infinite;
          transform-origin: 873px 150px;
        }
        @keyframes signal {
          from {
            opacity: 1;
            transform: scale(0.5);
          }
          to {
            opacity: 0;
            transform: scale(2.5);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .plane {
            offset-distance: 52%;
          }
        }
        .wavelet {
          animation: ripple 3s ease-in-out alternate infinite;
        }
        @keyframes ripple {
          to {
            transform: translateX(15px);
          }
        }
      `}
    >
      <circle cx="628" cy="214" r="56" fill={yellow} stroke={gold} />
      <path
        d="M0 202q66-49 151-21t130 14q123-28 180 9l70 19H0M717 216q91-20 141-12t142-28v51H700z"
        stroke="none"
        fill={mint}
      />
      <path d="M1 219h998v72q0 19-19 19H20q-19 0-19-19z" fill={blue} stroke="none" />
      <path d="M1 219h998" />
      <g className="wavelet">
        {repeat(26, (i) => (
          <path
            d={`M${16 + 36 * i} ${230 + ((i * 23) % 66)}h${(i % 4) * 7 + 12}`}
            stroke={i % 3 ? paper : ink}
            strokeWidth={i % 3 ? 3 : 1.5}
          />
        ))}
      </g>
      <path d="M585 232h87m-73 12h55m-33 14h38m-50 15h23" stroke={yellow} strokeWidth="5" />
      <path d="M873 150L692 193 716 218Z" className="beam" fill={yellow} stroke="none" />
      <path d="M848 230l12-70h27l12 70z" fill={paper} />
      <path d="M857 176h33l3 17h-39z" fill={peach} />
      <path d="M856 141h34v20h-34z" fill={gold} />
      <path d="M850 140l23-19 23 19zM869 207h9v22h-9z" fill={ink} />
      <path
        d="M757 261q45-41 123-35t120-19v86q0 18-18 18H841zM0 217q90 23 219 22t217 72H17q-17 0-17-17z"
        fill={mint}
        stroke="none"
      />
      <path d="M757 261q45-41 123-35t120-19M0 217q90 23 219 22t217 72" />
      <Palm x={129} y={253} s={0.91} />
      <Palm x={954} y={248} s={0.55} />
      <Person x={253} y={222} s={1.03} {...me} front={[128, 26]} frontAnim="wave" look={1} shirt={peach} />
      <Person
        x={196}
        y={230}
        s={0.85}
        dir={-1}
        hair="bun"
        front={[133, 20]}
        frontAnim="wave"
        shirt={yellow}
      />
      <path d="M309 285v-49h10v49z" fill={paper} />
      <path d="M289 247v-23q0-12 15-12h23q12 0 12 12v23z" fill={gold} />
      <path d="M300 226h29m-15-15v-11h13v7h-13" strokeWidth="3" />
      <circle className="signal" cx="873" cy="150" r="16" stroke={gold} strokeWidth="2" />
      <path className="trail" pathLength="1" d={flight} stroke="#b15c4e" strokeWidth="3" />
      <g className="plane">
        <path d="M-24-9L26 0l-46 13 5-11z" fill={paper} />
        <path d="M-20 13L-8 4 26 0l-41 2-9-11" fill={lilac} />
      </g>
      <Text align="middle" x={504} y={75} size={43} weight={800}>
        Thanks for stopping by!
      </Text>
      <Text align="middle" x={504} y={111} size={22}>
        Say hello from wherever you are.
      </Text>
      <Icon x={212} y={60} />
      <Icon x={786} y={103} r={8} />
    </Scene>
  );
}
