import { deskChapters, taskRow } from "./tasks";
import { checklist } from "./checklist";
import React from "react";
import { Person, Plant, Ground, Mug, Steam } from "./characters";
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

export function Now({ cfg, seed }) {
  const writer = checklist(seed);
  const rows = ["working", "learning"].map((key, i) =>
    taskRow(
      key,
      [...new Set<string>([cfg[key], ...(cfg[key + "Queue"] ?? [])])],
      writer.strokes[i],
      writer.duration,
    ),
  );
  const lines = [
    ["BUILDING", cfg.working],
    ["LEARNING", cfg.learning],
    ["LISTENING TO", cfg.listening],
  ];
  return (
    <Scene
      title={lines.map((l) => l.join(" ")).join(". ")}
      height={308}
      css={`
        ${writer.css}
        ${rows.map((r) => r.css).join("")}
        .melody {
          animation: sing 3.1s ease-out infinite;
          opacity: 0;
        }
        @keyframes sing {
          0% {
            transform: translate(0, 0) scale(0.4);
            opacity: 0;
          }
          14%,
          68% {
            opacity: 1;
          }
          40% {
            transform: translate(14px, -33px) rotate(20deg);
          }
          100% {
            transform: translate(-8px, -88px) rotate(-22deg) scale(1.25);
            opacity: 0;
          }
        }
        .cloud {
          animation: pass 13s ease-in-out infinite alternate;
        }
        @keyframes pass {
          to {
            transform: translateX(111px);
          }
        }
        .rain {
          animation: rain 0.65s linear infinite;
        }
        @keyframes rain {
          to {
            stroke-dashoffset: -48;
          }
        }
        .eq {
          transform-box: fill-box;
          transform-origin: bottom;
          animation: eq 0.52s ease-in-out infinite alternate;
        }
        @keyframes eq {
          to {
            transform: scaleY(0.22);
          }
        }
      `}
    >
      <metadata id="show">
        {JSON.stringify(
          deskChapters(
            writer.strokes[0],
            writer.duration,
            rows.map((r) => r.laps),
          ),
        )}
      </metadata>
      <Ground x1={30} x2={430} y={278} />
      <rect x="64" y="34" width="274" height="148" rx="44" fill={blue} />
      <circle cx="129" cy="77" r="22" fill={yellow} />
      <g className="cloud">
        <path
          d="M117 83q-14-1-13-11t17-10q5-25 27-14 11 3 11 15 20-4 21 10t-16 10Z"
          fill={paper}
          strokeWidth="1.7"
        />
      </g>
      <path d="M67 145q60-58 106-25t82-4q41-32 81 2v28q-3 35-39 35H104q-33-2-37-36" fill={mint} />
      {repeat(14, (i) => (
        <path
          className="rain"
          style={delay(i * 0.31)}
          d={`M${99 + i * 17} 46l-20 101`}
          strokeDasharray="8 40"
          strokeWidth="1.5"
          stroke={paper}
        />
      ))}
      <path d="M202 34v148M65 99h272" />
      <path d="M85 271l-11-111q0-9 14-9h27q7 1 7 12v65h52v13H94m55 0 7 35" fill={peach} />
      <g id="desk">
        <path d="M166 215h208v10H166zM182 225l-6 52m179-52 7 52" fill={lilac} />
        <path d="M177 208h42l12-58h83l-14 65H177z" fill={paper} />
        <path d="M219 208h81M224 212h76" />
        <path d="M273 168l-13 11 8 1-7 12 16-14-9-1z" fill={gold} />
        <Mug x={330} y={214} s={1.7} />
        <Steam x={327} y={191} />
      </g>
      <Plant x={44} y={277} />
      <g transform={tr(308, 83)}>
        <g className="bob">
          <rect x="0" y="0" width="94" height="58" rx="8" fill={paper} />
          {repeat(10, (i) => (
            <rect
              className="eq"
              x={10 + 7.7 * i}
              y={11}
              height={36}
              width="5"
              rx="2"
              fill={i % 3 ? ink : gold}
              stroke="none"
              style={{ ...delay(i * 0.12), animationDuration: 0.4 + (i % 3) * 0.19 + "s" }}
            />
          ))}
        </g>
      </g>
      {repeat(3, (i) => (
        <g transform={tr(285 + i * 52, 104)}>
          <g className="melody" style={delay(i * 1.13)}>
            <path d="M0 0v-17l13-4v16" strokeWidth="3" />
            <ellipse cx="-4" cy="1" rx="5" ry="3.5" fill={i % 2 ? gold : ink} />
            <ellipse cx="9" cy="-4" rx="5" ry="3.5" fill={i % 2 ? gold : ink} />
          </g>
        </g>
      ))}
      <g transform={tr(371, 172)}>
        <g className="spin">
          <circle r="25" fill={ink} />
          <circle r="20" stroke={mint} strokeDasharray="31 47" strokeWidth="2.5" />
          <circle r="16" stroke={paper} strokeDasharray="23 39" />
          <circle r="13" fill={gold} />
          <circle r="3" fill={paper} />
        </g>
      </g>
      <Icon x={45} y={128} r={7} />
      {lines.map(([label, value], i) => (
        <g key={label} transform={tr(472, 54 + i * 87)}>
          {i < 2 ? (
            writer.box(i)
          ) : (
            <g className="bob">
              <path d="M-7 32V11L8 7V28" strokeWidth="4" />
              <ellipse cx="-11" cy="32" rx="6" ry="4" fill={gold} />
              <ellipse cx="4" cy="28" rx="6" ry="4" fill={gold} />
            </g>
          )}
          <Text x={30} y={0} size={16} letterSpacing="2" weight={700}>
            {label}
          </Text>
          {i < 2 ? (
            rows[i].node
          ) : (
            <Text x={30} y={36} size={Math.min(27, Math.floor(780 / [...value].length))} weight={650}>
              {value}
            </Text>
          )}
        </g>
      ))}
      {writer.node}
      <use className="infront" href="#desk" />
    </Scene>
  );
}

export const tools = [
  ["Languages", "Python · TypeScript · JavaScript · Java · PHP · Bash"],
  ["Web", "React · Angular · Redux · Node.js · NestJS · Express"],
  ["Apps", "FastAPI · Flask · Electron · Android Studio · Bootstrap · CSS"],
  ["ML & data", "PyTorch · TensorFlow · Anaconda · Elasticsearch"],
  ["Storage", "Postgres · MySQL · MongoDB · Redis · SQLite · Firebase"],
  ["Workflow", "Git · GitHub · Selenium · Heroku · Markdown"],
];
export function Toolbox() {
  return (
    <Scene
      title="The toolbox"
      height={338}
      css={`
        .runline {
          animation: trace 4.5s linear infinite;
          stroke-dasharray: 44 690;
          stroke-dashoffset: 45;
        }
        @keyframes trace {
          to {
            stroke-dashoffset: -689;
          }
        }
        .claw {
          animation: lift 4.6s ease-in-out infinite;
        }
        @keyframes lift {
          0%,
          100% {
            transform: translate(0, 0);
          }
          20% {
            transform: translate(0, -40px);
          }
          45%,
          56% {
            transform: translate(75px, -40px);
          }
          74% {
            transform: translate(75px, -28px);
          }
        }
      `}
    >
      {tools.map(([key, line], i) => (
        <g key={key} transform={tr(40, 58 + i * 44)}>
          <rect
            x="0"
            y="-24"
            width="127"
            height="33"
            rx="6"
            fill={[yellow, mint, blue, peach, lilac, paper][i]}
            strokeWidth="1.7"
          />
          <Text align="middle" x={64} y={-1} size={18} weight={700}>
            {key}
          </Text>
          <Text x={145} y={0} size={20} weight={500}>
            {line}
          </Text>
          <path className="runline" style={delay(i * 0.65)} d="M146 11H680" stroke={gold} strokeWidth="3" />
        </g>
      ))}
      <Ground x1={738} x2={968} y={301} />
      <path d="M750 300V30h202v270M751 46h201m-191 0v253m180-253v253" fill={mint} />
      <path d="M760 38h181" strokeDasharray="10 12" strokeWidth="4" />
      <clipPath id="rail">
        <rect x="765" width="176" y="47" height="185" />
      </clipPath>
      <g clipPath="url(#rail)">
        <g className="claw">
          <path d="M808 10v110M797 10v110M803 120l-35 26v19m35-45 34 26v19" />
          <circle cx="803" cy="119" r="10" fill={gold} />
          <rect x="769" y="139" width="67" height="52" rx="5" fill={peach} />
          <path d="M769 150h67m-33-10v10M790 164l-8 7 8 6m24-13 8 7-8 6m-9-16-6 19" />
        </g>
      </g>
      <rect x="771" y="244" width="66" height="56" rx="5" fill={yellow} />
      <path d="M771 256h65m-34-12v12" />
      <circle cx="803" cy="278" r="12" fill={lilac} className="spin" strokeDasharray="6 5" strokeWidth="5" />
      <circle cx="803" cy="278" r="4" fill={paper} />
      <Person
        x={886}
        y={251}
        s={1.03}
        dir={-1}
        hair="curly"
        accessory="glasses"
        front={[55, 50]}
        back={[0, 23]}
        look={1}
        frontAnim="type"
        holding={(x, y) => (
          <g transform={tr(x, y)}>
            <rect x="-15" y="-24" width="32" height="40" rx="3" fill={paper} stroke={ink} strokeWidth="2" />
            <path d="M-8-15H9M-8-8H7" stroke={ink} />
          </g>
        )}
      />
    </Scene>
  );
}

export function Projects({ featured }) {
  return (
    <Scene
      title="Shipping open source"
      height={322}
      css={`
        .belt {
          animation: belt 1.3s linear infinite;
        }
        @keyframes belt {
          to {
            stroke-dashoffset: -44;
          }
        }
        .line {
          animation: sort 16s cubic-bezier(0.45, 0, 0.26, 1) infinite;
        }
        @keyframes sort {
          0%,
          12% {
            transform: translateX(0);
          }
          25%,
          37% {
            transform: translateX(189px);
          }
          50%,
          62% {
            transform: translateX(378px);
          }
          75%,
          87% {
            transform: translateX(567px);
          }
          100% {
            transform: translateX(756px);
          }
        }
        .package {
          animation: stamp 4s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: bottom;
        }
        @keyframes stamp {
          0%,
          25%,
          100% {
            transform: none;
          }
          6% {
            transform: translateY(-9px) rotate(-2deg);
          }
          12% {
            transform: scaleY(0.95);
          }
        }
        .tape {
          animation: tape 4s ease-out infinite;
          transform-box: fill-box;
          transform-origin: center top;
        }
        @keyframes tape {
          0% {
            transform: scaleY(0);
          }
          12%,
          96% {
            transform: scaleY(1);
          }
          100% {
            transform: scaleY(0);
          }
        }
        .arms {
          animation: drop 4s ease-in-out infinite;
        }
        @keyframes drop {
          0%,
          12% {
            transform: translateY(0);
          }
          25%,
          79% {
            transform: translateY(-53px);
          }
          100% {
            transform: translateY(0);
          }
        }
        .flicker {
          animation: flash 2s alternate infinite;
        }
        @keyframes flash {
          to {
            fill: #e3a92b;
          }
        }
      `}
    >
      <path d="M38 290H960M157 252v38m14-38v38m664-38v38m14-38v38" />
      <rect x="107" y="215" width="781" height="44" rx="22" fill={paper} />
      <path className="belt" d="M137 223H859" strokeWidth="3" strokeDasharray="18 26" />
      {repeat(18, (i) => (
        <g transform={tr(133 + i * 43, 239)}>
          <g className="spin">
            <circle r="11" fill={mint} />
            <path d="M-7 0H7M0-7V7" strokeWidth="1.7" />
          </g>
        </g>
      ))}
      <clipPath id="conveyor">
        <rect x="120" y="86" width="756" height="132" />
      </clipPath>
      <g clipPath="url(#conveyor)">
        <g className="line">
          {[...featured, ...featured].map(({ name, stars, forks }, i) => (
            <g key={i} transform={tr(126 + (i - 4) * 189, 109)}>
              <g className="package" style={delay((i % 4) * 0.17)}>
                <rect y="0" width="177" height="104" rx="6" fill={[blue, peach, yellow, mint][i % 4]} />
                <path d="M1 19h175" />
                <rect className="tape" x="75" width="26" height="25" fill={paper} strokeWidth="1.5" />
                <Text
                  x={88}
                  y={51}
                  align="middle"
                  size={Math.min(21, Math.floor(273 / name.length))}
                  weight={750}
                >
                  {name}
                </Text>
                <path d="M16 63h145" opacity=".45" strokeWidth="1.4" />
                <Text x={88} y={87} align="middle" size={15}>
                  {stars} stars · {forks} forks
                </Text>
              </g>
            </g>
          ))}
        </g>
      </g>
      {repeat(2, (i) => (
        <g transform={tr(214 + i * 567, 0)}>
          <g className="arms">
            <path d="M-7-25V95H7V-25" fill={blue} />
            <rect x="-28" y="88" width="56" height="20" rx="6" fill={gold} />
            <path d="M-18 93l-7 9m20-9-7 9m20-9-7 9m20-9-7 9" strokeWidth="4" />
          </g>
          <rect x="-31" y="0" width="62" height="27" rx="5" fill={mint} />
          <circle cx="0" cy="14" r="5" fill={ink} />
        </g>
      ))}
      <Person
        x={66}
        y={230}
        s={1.23}
        hair="cap"
        lean={5}
        front={[59, 49]}
        back={[33, 49]}
        frontAnim="type"
        look={1}
      />
      <Person
        x={932}
        y={230}
        dir={-1}
        s={1.23}
        hair="mohawk"
        lean={5}
        front={[66, 47]}
        back={[2, 24]}
        look={1}
        shirt={lilac}
      />
      <g transform={tr(286, 56)}>
        <path d="M-40 0H-9m430 0h29" strokeDasharray="8 8" />
        <rect width="412" y="-26" height="49" rx="23" fill={paper} />
        <circle cx="31" r="9" className="flicker" fill={mint} />
        <Text x={222} y={7} align="middle" size={21} weight={700}>
          Packed and shipped
        </Text>
      </g>
      <Icon x={119} y={74} />
      <Icon x={878} y={53} r={13} />
    </Scene>
  );
}
