import { logos } from "./logos";
import React from "react";
import { Person } from "./characters";
import { Text, Scene, Icon, ink, paper, peach, mint, gold, blue, lilac, yellow, tr, delay } from "./scene";
import { activity } from "./stats.mjs";

export const contacts = [
  ["linkedin", "LinkedIn", "https://www.linkedin.com/in/nuhmanpk/"],
  ["x", "X", "https://x.com/pk__nuhman"],
  ["dev", "Dev.to", "https://dev.to/nuhmanpk"],
  ["medium", "Medium", "https://medium.com/@nuhmanpk"],
  ["kaggle", "Kaggle", "https://www.kaggle.com/nuhmanpk"],
  ["stack", "Stack Overflow", "https://stackoverflow.com/users/16388290/nuhman-pk"],
  ["codepen", "CodePen", "https://codepen.io/nuhmanpk"],
  ["instagram", "Instagram", "https://www.instagram.com/nuhman_pk"],
  ["google", "Google Developers", "https://g.dev/nuhmanpk"],
];
export const intro = [
  ["portfolio", "Portfolio", "https://nuhmanpk.github.io/portfolio/"],
  ["models", "Hugging Face", "https://huggingface.co/nuhmanpk"],
  contacts[0],
  ["writing", "Writing", "https://medium.com/@nuhmanpk"],
  contacts[4],
  contacts[7],
];
export function Badge({ id, label, index }) {
  const w = 59 + label.length * 9;
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={w} height="42" viewBox={"0 0 " + w + " 42"}>
      <title>{label}</title>
      <style>{`.seal{transform-origin:22px 21px;animation:letter 6s ${-index * 0.42}s ease-in-out infinite}
 @keyframes letter{0%,15%,100%{transform:translateY(0)}6%{transform:translateY(-3px) rotate(-13deg)}11%{transform:rotate(9deg)}}
 @media(prefers-reduced-motion:reduce){.seal{animation:none}}`}</style>
      <rect
        x="1"
        y="3"
        width={w - 2}
        height="35"
        rx="8"
        stroke={ink}
        strokeWidth="1.6"
        fill={[mint, peach, blue, lilac, yellow][index % 5]}
      />
      <g className="seal">
        <g transform="translate(10 9) scale(.94)">{logos[id === "writing" ? "medium" : id]}</g>
      </g>
      <Text x={(w + 34) / 2} y={26} size={16} align="middle" fontFamily="Arial, sans-serif">
        {label}
      </Text>
    </svg>
  );
}
export function Achievements({ data }) {
  const sum = (key) => data.repos.reduce((s, r) => s + r[key], 0);
  const { total, active, best } = activity(data.days);
  const languages = new Set(data.repos.filter((r) => r.language).map((r) => r.language));
  const unlocked = [
    ["First project", data.repos.length >= 1],
    ["30 repositories", data.repos.length >= 30],
    ["100 stars", sum("stars") >= 100],
    ["1,000 stars", sum("stars") >= 1000],
    ["100 followers", data.followers >= 100],
    ["100 forks", sum("forks") >= 100],
    ["5 languages", languages.size >= 5],
    [
      "5 years on GitHub",
      data.days.at(-1).date >= String(Number(data.since.slice(0, 4)) + 5) + data.since.slice(4),
    ],
    ["7-day streak", best >= 7],
    ["30-day streak", best >= 30],
    ["90 active days", active >= 90],
    ["500 contributions", total >= 500],
  ];
  return (
    <Scene
      title="Milestones from public repositories and the past 365 days"
      height={300}
      css={`
        .pin {
          animation: pin 7s ease-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }
        @keyframes pin {
          0%,
          24%,
          100% {
            transform: none;
          }
          9% {
            transform: scale(1.25) rotate(14deg);
          }
          15% {
            transform: rotate(-12deg);
          }
        }
        .float {
          animation: float 3s ease-in-out alternate infinite;
        }
        @keyframes float {
          to {
            transform: translateY(-24px) rotate(4deg);
          }
        }
      `}
    >
      <Text x={46} y={52} size={26} weight={750}>
        The trophy wall
      </Text>
      <Text x={751} y={52} align="end" size={20}>
        {unlocked.filter((a) => a[1]).length} of 12 unlocked
      </Text>
      {unlocked.map(([label, on], i) => (
        <g key={String(label)} transform={tr(49 + (i % 4) * 181, 104 + Math.floor(i / 4) * 67)}>
          <g className={on ? "pin" : ""} style={delay(7 - i * 0.44)}>
            <path d="M-4-13h16L8 7l-10 12-13-11 5-21Z" fill={on ? [gold, peach, blue, mint][i % 4] : paper} />
            {on ? (
              <path d="M-8 0l5 5L6-6" strokeWidth="3" />
            ) : (
              <path d="M-6-1v-3q4-9 8 0v3M-7 0H3v7H-7z" strokeWidth="1.6" />
            )}
          </g>
          <Text x={23} y={6} size={17} weight={600}>
            {label}
          </Text>
        </g>
      ))}
      <path d="M785 270h172" />
      <g transform={tr(870, 125)}>
        <g className="float">
          <path d="M0 38Q-42 14-35-21h70Q41 14 0 38M-35-12h-22q9 38 40 35M35-12h22q-9 38-40 35" fill={gold} />
          <Icon x={0} y={2} r={16} color={paper} />
        </g>
      </g>
      <Icon x={800} y={61} />
      <Icon x={947} y={87} r={14} />
      <Person x={870} y={235} s={0.72} hair="cap" front={[141, 20]} back={[-141, -20]} mouth="open" />
    </Scene>
  );
}
