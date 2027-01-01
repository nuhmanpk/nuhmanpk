import { riverMotion, Birds, River } from "./river";
import React from "react";
import { Person, Ground } from "./characters";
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
import { activity } from "./stats.mjs";

export function City({ days }) {
  const { total, current, best, active } = activity(days);
  const weekOffset = new Date(days[0].date).getUTCDay();
  const weeks = Array.from({ length: 53 }, (_, i) =>
    days.filter((_, j) => Math.floor((j + weekOffset) / 7) === i),
  );
  const heights = weeks.map((week) => Math.round(16 + Math.sqrt(week.reduce((a, b) => a + b.count, 0)) * 16));
  const scale = Math.min(1, 136 / Math.max(...heights));
  const end = new Date(days.at(-1).date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  return (
    <Scene
      title={total + " contributions in the 365 days ending " + end}
      height={400}
      bg="#dfeae6"
      css={`
        .rise {
          animation: build 1.25s cubic-bezier(0.33, 0.02, 0.3, 1) both;
          transform-origin: bottom;
          transform-box: fill-box;
        }
        @keyframes build {
          0% {
            transform: scaleY(0.1);
          }
          85% {
            transform: scaleY(1.06);
          }
          100% {
            transform: scaleY(1);
          }
        }
        .night {
          animation: dusk 12s ease-in-out infinite;
          opacity: 0;
        }
        @keyframes dusk {
          0%,
          24%,
          90%,
          100% {
            opacity: 0;
          }
          48%,
          71% {
            opacity: 1;
          }
        }
        .dawn {
          animation: arc 12s ease-in-out infinite;
        }
        @keyframes arc {
          0%,
          100% {
            transform: translate(-45px, 77px);
          }
          20% {
            transform: translate(0, 0);
          }
          49%,
          85% {
            transform: translate(110px, 150px);
          }
          86% {
            transform: translate(-70px, 150px);
          }
        }
        .meteor {
          animation: shoot 4.8s infinite linear;
          opacity: 0;
        }
        @keyframes shoot {
          0% {
            transform: translate(0, 0);
            opacity: 0;
          }
          6% {
            opacity: 1;
          }
          26%,
          100% {
            transform: translate(-196px, 65px);
            opacity: 0;
          }
        }
        .water {
          animation: water 3s ease-in-out infinite alternate;
        }
        @keyframes water {
          to {
            transform: translateX(13px);
          }
        }
        .light {
          animation: lit 5s infinite alternate;
        }
        @keyframes lit {
          0%,
          55% {
            fill: #ffebb4;
          }
          95%,
          100% {
            fill: #e3a92b;
          }
        }
        ${riverMotion}
      `}
    >
      {" "}
      <Text x={44} y={46} size={18} weight={700} letterSpacing="2">
        365 DAYS OF CODE
      </Text>
      <Text x={955} y={46} size={17} align="end">
        Through {end}
      </Text>
      {[
        [total, "contributions"],
        [active, "active days"],
        [current + " days", "current streak"],
        [best + " days", "longest streak"],
      ].map(([n, label], i) => (
        <g key={label} transform={tr(145 + i * 235, 98)}>
          <Text x={0} y={0} size={42} weight={800} align="middle">
            {n}
          </Text>
          <Text x={0} y={28} size={19} align="middle">
            {label}
          </Text>
        </g>
      ))}
      <defs>
        <linearGradient id="dusk" x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#e2e9e4" stopOpacity="0" />
          <stop offset=".28" stopColor="#345072" />
          <stop offset=".68" stopColor="#334258" />
          <stop offset="1" stopColor="#ed9f6d" />
        </linearGradient>
      </defs>
      <g className="night">
        <rect y="129" width="1000" height="178" fill="url(#dusk)" stroke="none" />
        {repeat(55, (i) => (
          <circle
            className="twinkle"
            style={delay(i * 0.13)}
            cx={13 + ((i * 71) % 978)}
            cy={166 + ((i * i * 17 + 7 * i) % 73)}
            r={i % 3 === 0 ? 2.3 : 1.4}
            fill={paper}
            stroke="none"
          />
        ))}
        <path d="M236 163q-19 43 33 40-29 37-56 6-20-28 23-46" fill={yellow} strokeWidth="1.6" />
        <path className="meteor" d="M742 147l-70 23" stroke={paper} strokeWidth="3" />
      </g>
      <circle className="dawn" cx="785" cy="215" r="48" fill={yellow} />
      <Birds />
      <path d="M0 245q122-65 235-18t235-4q130-49 244 5t286-20v107H0" fill={mint} stroke="none" />
      <path
        className="night"
        d="M0 245q122-65 235-18t235-4q130-49 244 5t286-20v98H0"
        fill="#496766"
        stroke="none"
      />
      {weeks.map((week, i) => {
        const h = Math.max(
          week.some((d) => d.count) ? (week.findLastIndex((d) => d.count) >> 1) * 9 + 13 : 10,
          Math.round(heights[i] * scale),
        );
        return (
          <g key={i} transform={tr(24 + i * 18, 307 - h)} strokeWidth="1.7">
            <g className="rise" style={{ animationDelay: i * 0.018 + "s" }}>
              <rect width="16" height={h} rx="1" fill={["#50766b", "#30594f", "#678b7b", "#355c57"][i % 4]} />
              {h > 62 && <path d="M8 0v-10m-3 5h6" />}
              {week.map((day, j) =>
                day.count ? (
                  <rect
                    key={day.date}
                    className="light"
                    style={delay((i * 7 + j) * 0.61)}
                    x={j % 2 ? 9 : 3}
                    y={5 + Math.floor(j / 2) * 9}
                    width="4"
                    height="6"
                    fill={yellow}
                    stroke="none"
                  >
                    <title>{day.date + " · " + day.count}</title>
                  </rect>
                ) : null,
              )}
            </g>
          </g>
        );
      })}
      <path d="M1 309h998v70q0 20-20 20H21q-20 0-20-20z" fill={blue} stroke="none" />
      <path className="night" d="M1 309h998v70q0 20-20 20H21q-20 0-20-20z" fill="#6b92a8" stroke="none" />
      <path d="M1 308h998" />
      <g className="water">
        {repeat(24, (i) => (
          <path
            d={`M${22 + i * 39} ${323 + ((i * 37) % 55)}h${12 + (i % 4) * 6}`}
            stroke={i % 3 ? paper : ink}
            strokeWidth={i % 3 ? 3 : 1.7}
          />
        ))}
      </g>
      <River />
    </Scene>
  );
}
export function Review({ days, repos }) {
  const weeks = Array.from(
    { length: 12 },
    (_, i) => activity(days.slice(days.length - 84 + i * 7, days.length - 77 + i * 7)).total,
  );
  const languages = new Map<string, number>();
  for (const { language } of repos) if (language) languages.set(language, (languages.get(language) || 0) + 1);
  const sorted = [...languages].sort((a, b) => b[1] - a[1]);
  const count = sorted.reduce((s, [, n]) => s + n, 0);
  const rows = sorted.slice(0, 4);
  if (sorted.length > 4) rows.push(["Other", sorted.slice(4).reduce((s, [, n]) => s + n, 0)]);
  const recent = activity(days.slice(-84));
  return (
    <Scene
      height={338}
      title="The past 12 weeks and primary languages of public, non-fork repositories"
      css={`
        .bar {
          transform-box: fill-box;
          transform-origin: bottom;
          animation: grow 1.1s ease-out both;
        }
        @keyframes grow {
          from {
            transform: scaleY(0.01);
          }
          to {
            transform: scaleY(1);
          }
        }
        .bar.h {
          transform-origin: left;
          animation-name: extend;
        }
        @keyframes extend {
          from {
            transform: scaleX(0.01);
          }
          to {
            transform: scaleX(1);
          }
        }
        .pointer {
          animation: point 5s ease-in-out infinite alternate;
          transform-origin: 429px 238px;
        }
        @keyframes point {
          to {
            transform: rotate(26deg);
          }
        }
      `}
    >
      <rect x="32" y="29" width="427" height="263" fill={paper} rx="11" />
      <Text x={57} y={70} size={26} weight={750}>
        Last 12 weeks
      </Text>
      <Text x={57} y={102} size={19}>
        {recent.total} contributions · {recent.active} active days
      </Text>
      {weeks.map((n, i) => {
        const h = Math.round((107 * n) / Math.max(1, ...weeks));
        return (
          <g key={i}>
            <rect
              x={59 + 28 * i}
              y={249 - h}
              height={h || 1}
              width="18"
              rx="4"
              fill={n === Math.max(...weeks) ? gold : mint}
              className="bar"
              style={{ animationDelay: i * 0.07 + "s" }}
            />
            <Text x={68 + 28 * i} y={239 - h} align="middle" size={13}>
              {n}
            </Text>
          </g>
        );
      })}
      <path d="M53 250h342" />
      <Text x={55} y={275} size={15}>
        12 weeks ago
      </Text>
      <Text x={392} y={275} size={15} align="end">
        today
      </Text>
      <Ground x1={402} x2={527} y={313} />
      <g className="pointer">
        <path d="M430 238l-26-33" />
        <circle cx="404" cy="205" r="4" fill={gold} />
      </g>
      <Person
        x={468}
        y={264}
        dir={-1}
        hair="bun"
        accessory="glasses"
        s={1.02}
        front={[54, 48]}
        look={1}
        shirt={lilac}
      />
      <Icon x={498} y={132} />
      <Text x={538} y={70} size={26} weight={750}>
        Languages by repository
      </Text>
      {rows.map(([lang, n], i) => (
        <g key={lang} transform={tr(539, 109 + 38 * i)}>
          <Text x={0} y={7} size={18}>
            {lang}
          </Text>
          <rect x="164" y="-10" width="182" height="18" rx="8" fill={paper} strokeWidth="1.7" />
          <rect
            className="bar h"
            style={{ animationDelay: i * 0.1 + "s" }}
            x="164"
            y="-10"
            width={Math.round((n / count) * 182)}
            height="18"
            rx="7"
            fill={[gold, peach, mint, blue, lilac][i]}
            strokeWidth="1.7"
          />
          <Text x={419} y={7} size={18} align="end">
            {Math.round((n / count) * 1000) / 10}%
          </Text>
        </g>
      ))}
      <Text x={538} y={309} size={16}>
        Primary language of {count} public repos, excluding forks
      </Text>
    </Scene>
  );
}

export function Goals({ data, cfg }) {
  const stars = data.repos.reduce((a, b) => a + b.stars, 0);
  const { best } = activity(data.days);
  const goals = [
    [stars, cfg.stars, "Stars"],
    [data.followers, cfg.followers, "Followers"],
    [best, cfg.streak, "Streak in days"],
  ];
  const awards = [
    [data.repos.length, "public repos"],
    [data.repos.reduce((a, b) => a + b.forks, 0), "forks"],
    [new Set(data.repos.map((r) => r.language).filter(Boolean)).size, "languages"],
  ];
  return (
    <Scene
      title="Milestones and goals"
      height={313}
      css={`
        .medal {
          animation: sway 3s ease-in-out alternate infinite;
          transform-origin: 0 0;
        }
        @keyframes sway {
          from {
            transform: rotate(-5deg);
          }
          to {
            transform: rotate(5deg);
          }
        }
        .pop {
          animation: pop 5s ease-out infinite;
          opacity: 0;
        }
        @keyframes pop {
          0%,
          61% {
            opacity: 0;
            transform: scale(0);
          }
          65% {
            opacity: 1;
          }
          81% {
            transform: scale(1.1) translateY(7px);
            opacity: 1;
          }
          94%,
          100% {
            transform: scale(1.2) translateY(32px);
            opacity: 0;
          }
        }
        .track {
          animation: progress 1.3s cubic-bezier(0.5, 0, 0.1, 1) both;
          transform-box: fill-box;
          transform-origin: left;
        }
        @keyframes progress {
          from {
            transform: scaleX(0.03);
          }
          to {
            transform: scaleX(1);
          }
        }
        .jump {
          animation: cheer 5s ease-in-out infinite;
        }
        @keyframes cheer {
          57%,
          68%,
          79% {
            transform: translateY(0);
          }
          63%,
          74% {
            transform: translateY(-26px);
          }
        }
      `}
    >
      <path d="M50 54Q225 105 423 54" />
      {awards.map(([n, label], i) => (
        <g key={label} transform={tr(103 + i * 130, i === 1 ? 77 : 66)}>
          <g className="medal" style={delay(i * 1.7)}>
            <path d="M-15 0h30L6 45H-6z" fill={[peach, blue, mint][i]} />
            <path d="M-9 0l10 31 9-31" />
            <circle cy="63" r="39" fill={[yellow, gold, peach][i]} />
            <circle cy="63" r="32" strokeWidth="1.6" strokeDasharray="4 5" />
            <Text x={0} y={71} size={24} weight={800} align="middle">
              {n}
            </Text>
          </g>
          <Text x={0} y={133} size={18} align="middle">
            {label}
          </Text>
        </g>
      ))}
      <Icon x={61} y={100} r={9} />
      <Icon x={400} y={160} r={11} />
      <Text x={230} y={259} align="middle" size={19}>
        On GitHub since {data.since.slice(0, 4)}
      </Text>
      <Ground x1={381} x2={542} y={284} />
      {repeat(3, (j) => (
        <g transform={tr(428 + j * 48, 94 - (j % 2) * 39)}>
          <g className="pop" style={delay(0.16 * j)}>
            {repeat(10, (i) => (
              <path
                transform={"rotate(" + i * 36 + ")"}
                d="M0 20v11"
                stroke={[gold, "#588d7c", "#eb846d"][i % 3]}
                strokeWidth="5"
              />
            ))}
          </g>
        </g>
      ))}
      <g className="jump">
        <Person
          x={475}
          y={228}
          s={1.15}
          hair="curly"
          look={1}
          front={[134, 12]}
          back={[-120, -24]}
          shirt={yellow}
        />
      </g>
      {goals.map(([n, target, label], i) => {
        const w = Math.round(381 * Math.min(1, Number(n) / Number(target)));
        return (
          <g key={label} transform={tr(555, 69 + i * 83)}>
            <Text x={0} y={0} size={21} weight={700}>
              {label}
            </Text>
            <Text x={382} y={0} align="end" size={20}>
              {n} / {target}
            </Text>
            <rect y="15" width="381" height="18" rx="9" fill={paper} />
            <g className="track" style={{ animationDelay: i * 0.35 + "s" }}>
              <rect y="15" width={w} height="18" rx="9" fill={[gold, mint, peach][i]} strokeWidth="1.7" />
              <circle cx={w} cy="24" r="10" fill={ink} />
              <path d={`M${w - 4} 24l3 3 5-6`} stroke={paper} opacity={n >= target ? 1 : 0} />
            </g>
          </g>
        );
      })}
    </Scene>
  );
}
