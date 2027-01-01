import React from "react";
import { track, move } from "./actor";
import { Text, gold, ink } from "./scene";

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);

// Scrub through the full combined rotation in the local preview, even
// when one queue wraps earlier than the other.
export function deskChapters(checks: number[], duration: number, laps: number[]) {
  const cycles = laps.reduce((a, b) => (a * b) / gcd(a, b), 1);
  const times = Array.from({ length: cycles }, (_, i) => checks.map((t) => i * duration + t - 1)).flat();
  times[0] = 0;
  return { length: cycles * duration, times };
}

// Match a whole number of walks AND a whole number of list rotations.
// A row can have its own length without repeating/skipping a task on wrap.
export function taskRow(id: string, items: string[], checks: number[], walks: number) {
  const laps = items.length / gcd(items.length, checks.length);
  const period = laps * walks;
  const times = Array.from({ length: laps }, (_, i) => checks.map((t) => i * walks + t)).flat();
  const widths = items.map((value) => {
    const units = Array.from(value).reduce(
      (n, ch) =>
        n +
        (/[MW@]/.test(ch)
          ? 0.92
          : /[ilI ,.:!']/u.test(ch)
            ? 0.3
            : /[A-Z]/.test(ch)
              ? 0.7
              : /[^\x00-\x7F]/.test(ch)
                ? 1
                : 0.565),
      0,
    );
    return Math.min(464, Math.round(26 * units));
  });
  // Local time is the start of the hand stroke. Hold the check for a beat,
  // strike out its line and uncover the replacement only after clearing the box.
  let css = "";
  const wipe = [],
    caret = [],
    strike = [],
    cursorAlpha = [];
  const on = items.map((_, i) => [[0, i === 0 ? 1 : 0]]);
  for (const [index, t] of times.entries()) {
    const current = index % items.length,
      next = (index + 1) % items.length;
    const before = widths[current],
      after = widths[next];
    if (items.length > 1) {
      on[current].push([t + 1.26, 1], [t + 1.58, 0]);
      on[next].push([t + 1.62, 0], [t + 1.63, 1]);
    }
    strike.push(
      [t + 0.68, "scaleX(0)"],
      [t + 1.08, "scaleX(" + before + ")"],
      [t + 1.37, "scaleX(" + before + ")"],
      [t + 1.58, "scaleX(0)"],
    );
    wipe.push([t + 1.45, move(0, 0)], [t + 1.61, move(-480, 0)]);
    cursorAlpha.push([t + 1.58, 0], [t + 1.66, 1], [t + 3.02, 1], [t + 3.1, 0]);
    // A stepped reveal with small punctuation pauses.
    const words = Array.from(items[next]);
    const weights = words.map((ch) => (ch === " " ? 2.5 : 1));
    const total = weights.reduce((a, b) => a + b, 0);
    let elapsed = 0;
    for (let i = 0; i <= words.length; i++) {
      const x = (after * i) / words.length;
      const time = t + 1.7 + (1.24 * elapsed) / total;
      wipe.push([time, move(x - 480, 0)]);
      caret.push([time, move(x + 2, 0)]);
      elapsed += weights[i] || 0;
    }
    wipe.push([t + 2.97, move(0, 0)]);
  }
  for (const [i, keys] of on.entries()) {
    keys.push([period, i === 0 ? 1 : 0]);
    css += track(id + "line" + i, period, keys, "opacity");
  }
  css += track(
    id + "wipe",
    period,
    [[0, move(0, 0)], ...wipe, [period, move(0, 0)]],
    "transform",
    "step-end",
  );
  css += track(id + "caret", period, caret, "transform", "step-end");
  css += track(id + "cursor", period, [[0, 0], ...cursorAlpha, [period, 0]], "opacity");
  css += track(id + "strike", period, [[0, "scaleX(0)"], ...strike, [period, "scaleX(0)"]]);
  const node = (
    <g transform="translate(30 36)">
      <clipPath id={id + "crop"}>
        <rect x="0" y="-31" width="480" height="42" className={id + "wipe"} />
      </clipPath>
      <g clipPath={"url(#" + id + "crop)"}>
        {items.map((text, i) => (
          <Text
            key={i}
            x={0}
            y={0}
            size={Math.min(27, Math.round(830 / [...text].length))}
            weight={650}
            textLength={widths[i]}
            lengthAdjust="spacingAndGlyphs"
            opacity={i ? 0 : 1}
            className={id + "line" + i}
          >
            {text}
          </Text>
        ))}
      </g>
      <rect
        width="1"
        height="3"
        y="-10"
        fill={ink}
        stroke="none"
        className={id + "strike"}
        transform="scale(0 1)"
      />
      <g className={id + "cursor"} opacity="0">
        <path className={id + "caret"} d="M0-23V4" stroke={gold} strokeWidth="4" />
      </g>
    </g>
  );
  return { css, node, times, period, laps };
}
