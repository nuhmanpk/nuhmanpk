import React from "react";
import { ink, paper, gold, peach, yellow, blue, mint, lilac, tr, repeat } from "../scene";
import { Head, Person } from "../characters";
import { Auto } from "../delivery";
import { Stage, Talk, Parcel, art, Burst } from "./props";
import { motion, windowed } from "./motion";

export const roadStyles = [
  motion("recovery", [
    [0, 0, 0],
    [68, 0, 0],
    [73, 31, 0],
    [81, 224, 0],
    [100, 992, 0],
  ]),
  motion("braking", [
    [0, -205, 0],
    [14, 192, 0],
    [19, 269, 0],
    [23, 296, 0],
    [100, 296, 0],
  ]),
  motion("reversing", [
    [0, 1240, 0],
    [30, 1240, 0],
    [43, 668, 0],
    [49, 555, 0],
    [100, 555, 0],
  ]),
  motion(
    "rope",
    [
      [0, 0, 0, 0, 1, 0.2],
      [46, 0, 0, 0, 1, 0.2],
      [54, 0, 0],
      [58, 0, 0],
      [65, 0, 0, 0, 1, 0.75],
      [100, 0, 0, 0, 1, 0.75],
    ],
    "ease-in-out",
  ),
  motion(
    "hook",
    [
      [0, -67, -107],
      [46, -67, -107],
      [54, -69, -29],
      [58, -69, -29],
      [65, -70, -53],
      [100, -70, -53],
    ],
    "ease-in-out",
  ),
  motion(
    "tilt",
    [
      [0, 0, 0],
      [58, 0, 0],
      [65, 0, 0, -9],
      [100, 0, 0, -9],
    ],
    "ease-in-out",
  ),
  windowed("failure", 15, 51),
  windowed("clank", 51, 64),
  windowed("ohno", 18, 41),
  windowed("rescueSign", 54, 78),
  motion("commute", [
    [0, -205, 0],
    [27, 368, 0],
    [36, 422, 0],
    [56, 422, 0],
    [65, 469, 0],
    [100, 1220, 0],
  ]),
  windowed("beep", 33, 59, 4),
  motion("tug", [
    [0, -409, 0],
    [37, 246, 0],
    [52, 283, 0],
    [79, 772, 0],
    [100, 1405, 0],
  ]),
  motion("speed", [
    [0, -252, 0],
    [31, 318, 0],
    [41, 352, 0],
    [53, 330, 0],
    [59, 351, 0],
    [72, 1460, -163, -6],
    [100, 1460, -163, -6],
  ]),
  windowed("engine", 34, 72),
  motion("lostTyre", [
    [0, -157, -17],
    [16, 379, -17],
    [20, 441, -17],
    [25, 499, -56],
    [31, 590, -16],
    [37, 674, -36],
    [43, 759, -16],
    [48, 824, -27],
    [53, 880, -16],
    [75, 1165, -16],
    [100, 1240, -16],
  ]),
  motion("threeWheels", [
    [0, -320, 0],
    [16, 216, 0],
    [22, 308, 0],
    [27, 325, 0, 3],
    [32, 331, 0, -2],
    [36, 332, 0],
    [60, 332, 0],
    [73, 348, 0],
    [86, 635, 0],
    [100, 1251, 0],
  ]),
  motion("reverseGear", [
    [0, -250, 0],
    [30, 739, 0],
    [39, 793, 0],
    [47, 790, 0],
    [61, 257, 0, -3],
    [66, 197, 0],
    [74, 205, 0],
    [100, 1330, 0],
  ]),
  motion(
    "floatCar",
    [
      [0, -256, 0],
      [24, 211, 0],
      [40, 335, -26, -8],
      [61, 535, -45, 4],
      [74, 706, 0, -2],
      [100, 1259, 0],
    ],
    "ease-in-out",
  ),
  motion("yield", [
    [0, -260, 0],
    [18, 231, 0],
    [24, 285, 0, 3],
    [27, 285, 0],
    [66, 285, 0],
    [73, 335, 0],
    [100, 1249, 0],
  ]),
  motion("quack", [
    [0, 485, 20, 0, 0.1],
    [13, 510, 0],
    [67, 1010, 0],
    [100, 1390, 0],
  ]),
  motion("pit", [
    [0, -240, 0],
    [23, 384, 0],
    [29, 440, 0],
    [67, 440, 0],
    [72, 482, 0],
    [100, 1303, 0],
  ]),
  motion(
    "service",
    [
      [0, -230, 0],
      [22, -230, 0],
      [41, 400, 0],
      [54, 400, 0],
      [79, -230, 0],
      [100, -230, 0],
    ],
    "ease-in-out",
  ),
  motion("deliveryBot", [
    [0, -140, 0],
    [21, 379, 0],
    [33, 444, 0],
    [65, 444, 0],
    [76, 523, 0],
    [100, 1143, 0],
  ]),
  motion(
    "mug",
    [
      [0, -140, -60],
      [21, 379, -60],
      [32, 444, -60],
      [43, 430, -135, -31],
      [50, 391, -146],
      [62, 393, -88],
      [78, 393, -88],
      [100, 393, -88, 0, 0.65],
    ],
    "ease-in-out",
  ),
  motion("locomotive", [
    [0, -208, 0],
    [100, 1660, 0],
  ]),
  motion(
    "launch",
    [
      [0, 509, 164],
      [16, 509, 0],
      [43, 509, 0],
      [53, 514, -5, 8],
      [64, 922, -74, 68],
      [72, 1157, -224, 75],
      [100, 1157, -224, 75],
    ],
    "ease-in-out",
  ),
  motion(
    "cargo",
    [
      [0, -120, 310],
      [23, 374, 305],
      [30, 494, 311],
      [52, 494, 310],
      [75, 858, 258],
      [100, 1200, 278],
    ],
    "ease-in-out",
  ),
  motion("dropCrate", [
    [0, -120, 391],
    [23, 374, 386],
    [30, 494, 392],
    [36, 494, 392],
    [44, 494, 423, 0, 1.13, 0.8],
    [47, 494, 413],
    [51, 494, 423],
    [64, 494, 423],
    [98, 1230, 423],
    [100, 1330, 423],
  ]),
  windowed("string", 0, 38),
  windowed("dropMessage", 43, 67),
  windowed("hot", 43, 88),
  `.tilt{transform-origin:33px 0}
 .stall{transform-origin:33px -18px;animation:stall 8s linear infinite}
 @keyframes stall{0%,14%,22%,100%{transform:none}15%,17%,19%,21%{transform:rotate(-2deg)}16%,18%,20%{transform:rotate(1deg)}}
 .stallTyre,.truckTyre{transform-box:fill-box;transform-origin:center}
 .stallTyre{animation:brakeWheel 8s linear infinite}
 .truckTyre{animation:truckWheel 8s linear infinite}
 @keyframes brakeWheel{0%{transform:rotate(0)}14%{transform:rotate(1338deg)}23%,68%{transform:rotate(1688deg)}81%{transform:rotate(2440deg)}100%{transform:rotate(5032deg)}}
 @keyframes truckWheel{0%,30%{transform:rotate(0)}43%{transform:rotate(-1650deg)}49%,68%{transform:rotate(-2000deg)}81%{transform:rotate(-1300deg)}100%{transform:rotate(900deg)}}
 .beacon{animation:flash .5s infinite alternate}
 @keyframes flash{to{fill:#fff4a7}}
 .smoke{animation:smoke 1.23s ease-out infinite}
 @keyframes smoke{0%{opacity:0;transform:translate(0,0) scale(.25)}22%{opacity:.98}100%{opacity:0;transform:translate(-33px,-76px) scale(1.6)}}
 .wag{animation:waddle .24s infinite ease-in-out alternate}
 @keyframes waddle{to{transform:translateY(-5px) rotate(7deg)}}
 .flame{animation:fuel .11s linear infinite alternate}
 @keyframes fuel{to{transform:scaleX(.7)}}
 .spanner{animation:twist .32s ease-in-out alternate infinite}
 @keyframes twist{to{transform:rotate(36deg)}}
 .pile{animation:wobble .7s ease-in-out alternate infinite;transform-origin:35px -121px}
 @keyframes wobble{from{transform:rotate(-6deg)}to{transform:rotate(8deg)}}
 .breathe{animation:breathe .15s alternate infinite}
 @keyframes breathe{to{transform:translateY(-2px)}}
 `,
].join("\n");

function Wheel({ x = 0, y = 0, truck = false }) {
  return (
    <g transform={tr(x, y)}>
      <circle r="17" fill={ink} />
      <circle r="11" fill={paper} />
      <g className={truck ? "truckTyre" : "tyre"}>
        <path d="M-9 0h18M0-9V9" />
        <circle r="5" fill={gold} />
      </g>
    </g>
  );
}
function Exhaust({ x = 0, y = 0 }) {
  return (
    <g transform={tr(x, y)}>
      {repeat(4, (i) => (
        <path
          className="smoke"
          style={{ animationDelay: i * -0.307 + "s" }}
          d="M-13-1q-6-10 6-10 4-11 14-3 10-1 7 9 8 9-7 9-9 9-15 1-7 1-5-6Z"
          fill={i % 2 ? paper : "#c3ccca"}
          strokeWidth="1.4"
        />
      ))}
    </g>
  );
}

function TowTruck() {
  return (
    <g>
      <ellipse cx="136" rx="162" ry="4" stroke="none" opacity=".25" fill={ink} />
      <path d="M2-46l14-13h124v37H2z" fill={blue} />
      <path d="M55-56l-122-83-7 13L36-45" fill={gold} />
      <path d="M-59-127L37-60M85-58-67-138" strokeWidth="2" />
      <circle cx="-67" cy="-129" r="9" fill={paper} />
      <circle cx="-67" cy="-129" r="3" fill={ink} />
      <g transform="translate(-67 -129)">
        <path className="rope" d="M0 0L-2 100" strokeWidth="3" />
      </g>
      <g className="hook">
        <path d="M0-5v7q0 9-11 6l-1-8" strokeWidth="5" />
        <rect x="-5" y="-9" width="10" height="11" rx="2" fill={gold} />
      </g>
      <path d="M120-24v-99q0-10 11-10h57q14 0 22 16l24 48 32 7q12 2 12 18v24H120Z" fill="#79bda9" />
      <rect x="147" y="-146" width="37" height="13" rx="5" fill="#ff8756" className="beacon" />
      <path d="M137-119h55l27 52h-82z" fill={paper} />
      <path d="M161-68q2-16 10-16t12 16M198-76l11 8" fill={lilac} />
      <Head x={173} y={-94} r={15} hair="cap" look={1} />
      <path d="M149-55h16M222-65l19-20h13" />
      <rect x="249" y="-93" width="9" height="14" rx="4" fill={paper} />
      <rect x="-4" y="-49" width="135" height="30" fill={peach} rx="3" />
      <text x="94" y="-28" fontSize="14" textAnchor="middle">
        git pull
      </text>
      <rect x="262" y="-54" width="15" height="14" fill={yellow} rx="3" />
      <path d="M-6-20H284M175-27v-22h39" strokeWidth="5" />
      <path d="M10-18a25 25 0 0 1 50 0m145 0a25 25 0 0 1 50 0" fill={ink} />
      <Wheel truck x={35} y={-17} />
      <Wheel truck x={230} y={-17} />
      <circle cx="40" cy="-60" r="18" fill={blue} />
      <path d="M28-60h24m-12-12v24" strokeWidth="4" />
    </g>
  );
}
function Breakdown({ sign }) {
  return (
    <Stage id="tow">
      <g className="recovery">
        <g className="braking">
          <ellipse cx="33" cy="-1" rx="54" ry="4" stroke="none" opacity=".2" fill={ink} />
          <g className="tilt">
            <Auto sign={sign} broken />
            <circle cx="192" cy="-29" r="6" fill={paper} />
          </g>
          <g className="failure">
            <Exhaust x={175} y={-54} />
          </g>
          <g className="ohno">
            <Talk x={235} y={-120} words="uh oh!" color={peach} />
          </g>
        </g>
        <g className="reversing">
          <TowTruck />
          <g className="rescueSign">
            <Talk x={47} y={-109} words="on it!" />
          </g>
        </g>
        <g className="clank">
          <Burst x={481} y={-29} />
        </g>
      </g>
    </Stage>
  );
}
function Duck() {
  return (
    <g className="wag">
      <path d="M-24-25q10 6 24 1-4-23 12-22 16 1 11 19l-6 6q2 17-15 17t-26-21Z" fill={yellow} />
      <path d="M-13-19q17 1 15 9M-1-4v4h5" />
      <circle cx="16" cy="-36" r="2" fill={ink} />
      <path d="M22-34l12 5-12 2Z" fill={gold} />
    </g>
  );
}
function Engine() {
  return (
    <g className="flame">
      <path d="M0-20l-45 8 9 5-51 8 62 7-8 7 33 5Z" fill="#fa8968" />
      <path d="M0-9l-49 10 49 7" fill={yellow} stroke="none" />
    </g>
  );
}
export function Road({ sign }) {
  return (
    <g fill="none" stroke={ink} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <g id="taxi">
          <Auto sign={sign} />
        </g>
        <g id="duck">
          <Duck />
        </g>
      </defs>
      <g transform="translate(0 423)">
        <Breakdown sign={sign} />
        <Stage id="delivery">
          <g className="commute">
            {art("taxi")}
            <g className="beep">
              <path d="M202-60l11-13m-5 18 19-5m-18 12 13 3" strokeWidth="3.5" />
              <Talk x={252} y={-81} words="beep!" />
            </g>
          </g>
        </Stage>
        <Stage id="boxes">
          <g className="tug">
            <path d="M-180-23h186M-168-38h146v15h-146z" fill={blue} />
            <Wheel x={-142} y={-17} />
            <Wheel x={-49} y={-17} />
            <g transform="translate(-98 -38)">
              <g className="pile">
                {["README", "assets", "oops!"].map((label, i) => (
                  <g key={label} transform={tr(i === 1 ? -10 : 6, -58 * i)}>
                    <Parcel label={label} fill={[mint, peach, yellow][i]} />
                  </g>
                ))}
              </g>
            </g>
            {art("taxi")}
          </g>
        </Stage>
        <Stage id="parade">
          <g className="yield">
            {art("taxi")}
            <g className="beep">
              <Talk x={239} y={-58} words="after you" />
            </g>
          </g>
          {repeat(5, (i) => (
            <g className="quack" style={{ animationDelay: 0.32 * i + "s" }} transform="translate(0 90)">
              <g transform={"scale(" + (i ? 0.62 : 1) + ")"}>{art("duck")}</g>
            </g>
          ))}
        </Stage>
        <Stage id="flat">
          <g className="threeWheels">
            <Auto sign={sign} spare />
            <g className="beep">
              <Talk x={209} y={-72} words="spare?" />
            </g>
          </g>
          <g className="lostTyre">
            <Wheel />
          </g>
        </Stage>
        <Stage id="rocket">
          <g className="speed">
            {art("taxi")}
            <g transform="translate(-7 -61)">
              <g className="engine">
                <Engine />
              </g>
            </g>
          </g>
        </Stage>
        <Stage id="reverse">
          <g className="reverseGear">
            {art("taxi")}
            <g className="beep">
              <Talk x={-76} y={-71} words="git revert" color={yellow} />
            </g>
          </g>
        </Stage>
        <Stage id="flying">
          <g className="floatCar">
            {art("taxi")}
            <g transform="translate(69 -134) scale(.57)">{art("bunch")}</g>
          </g>
        </Stage>
        <Stage id="pitstop">
          <g className="pit">
            {art("taxi")}
            <g className="beep">
              <Talk x={244} y={-84} words="hotfix!" />
            </g>
          </g>
          <g className="service">
            <rect x="-69" y="-47" width="87" height="38" rx="7" fill={lilac} />
            <Wheel x={-56} y={-13} />
            <Wheel x={3} y={-13} />
            <Head x={-25} y={-66} r={18} hair="mohawk" look={1} />
            <g transform="translate(5 -44)">
              <g className="spanner">
                <path d="M0-5h57q10-10 19 0H64V5h12q-10 9-19 0H0Z" fill={blue} />
              </g>
            </g>
          </g>
        </Stage>
        <Stage id="magnet">
          <g className="tug">
            {art("taxi")}
            <path d="M-115-90h44q65 31 0 63h-44v-19h43q25-14 0-26h-43Z" fill="#f68a77" />
            <path d="M-99-90v18m0 26v19" stroke={paper} strokeWidth="6" />
            {repeat(5, (i) => (
              <g transform={tr(-162 - i * 40, -75 + (i % 2) * 34)}>
                <g className="bob" style={{ animationDelay: -i * 0.2 + "s" }}>
                  {art("glint")}
                </g>
              </g>
            ))}
          </g>
        </Stage>
        <Stage id="coffee">
          <g className="deliveryBot">
            <rect x="-53" y="-59" width="110" height="43" rx="11" fill={mint} />
            <rect x="-36" y="-51" width="74" height="23" rx="10" fill={ink} />
            <path d="M-9-44v8m19-8v8" strokeWidth="6" stroke={yellow} />
            <Wheel x={-29} y={-17} />
            <Wheel x={29} y={-17} />
          </g>
          <g className="mug">
            <path d="M14-27q24 0 0 17M-17-36h34l-3 36h-28Z" fill={peach} />
            <text y="-11" fontSize="17" textAnchor="middle">
              ++
            </text>
          </g>
        </Stage>
        <Stage id="train">
          <g className="locomotive">
            <path d="M-475-19h644" strokeWidth="6" />
            {["main", "test", "build"].map((label, i) => (
              <g key={label} transform={tr(-97 - i * 159, 0)}>
                <rect x="-69" y="-83" width="138" height="60" rx="8" fill={[blue, peach, lilac][i]} />
                <text y="-45" fontSize="22" textAnchor="middle">
                  {label}
                </text>
                <Wheel x={-42} y={-17} />
                <Wheel x={42} y={-17} />
              </g>
            ))}
            <path d="M0-20v-119h77v57h80q18 0 18 20v42z" fill={gold} />
            <path d="M-7-141h89v10H-7zM126-82l-8-42h36l-6 42Z" fill={mint} />
            <rect x="13" y="-120" width="51" height="53" fill={paper} />
            <Head x={38} y={-91} r={17} hair="cap" look={1} />
            <Wheel x={27} y={-17} />
            <Wheel x={82} y={-17} />
            <Wheel x={142} y={-17} />
            <Exhaust x={132} y={-124} />
          </g>
        </Stage>
        <Stage id="deploy">
          <g className="launch">
            <g className="breathe">
              <g className="hot">
                <g transform="translate(0 -16) rotate(-90)">
                  <Engine />
                </g>
              </g>
              <path d="M-23-52l-24 44 45-18L43-8 21-56" fill={peach} />
              <path d="M-18-14Q-42-94 0-137Q42-94 18-14Z" fill={paper} />
              <path d="M-20-104L0-137 20-104Z" fill={peach} />
              <circle cy="-77" r="16" fill={blue} />
              <path d="M-20-31h40M-9-77l6 6 11-12" />
            </g>
          </g>
        </Stage>
      </g>
      <Stage id="drone">
        <g className="cargo">
          {art("quad")}
          <path d="M0 0l-36 24h72Z" className="string" />
        </g>
        <g className="dropCrate">
          <Parcel label="npm" fill={peach} />
        </g>
        <g className="dropMessage">
          <Talk x={577} y={354} words="shipped!" />
        </g>
      </Stage>
    </g>
  );
}
