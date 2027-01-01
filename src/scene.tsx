import React from "react";
export const ink = "#16302a",
  paper = "#f2f5f1",
  ground = "#e7ece8",
  gold = "#e3a92b",
  mint = "#badfc9",
  peach = "#f9d4bd",
  blue = "#c5dfed",
  lilac = "#dfd5f3",
  yellow = "#ffebb4";
export const me = { hair: "fluffy", facial: "young" } as const;
export const repeat = (n, fn) =>
  Array.from({ length: n }, (_, i) => <React.Fragment key={i}>{fn(i)}</React.Fragment>);
export const tr = (x, y) => "translate(" + x + " " + y + ")";
export const delay = (d) => ({ animationDelay: -d + "s" });
export function Text({
  x,
  y,
  size = 22,
  weight = 600,
  align = "start",
  fill = ink,
  children,
  ...rest
}: React.SVGProps<SVGTextElement> & { size?: number; weight?: number; align?: "start" | "middle" | "end" }) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fontWeight={weight}
      textAnchor={align}
      fill={fill}
      stroke="none"
      {...rest}
    >
      {children}
    </text>
  );
}
export function Icon({ x, y, r = 10, color = gold }) {
  return (
    <g transform={tr(x, y)}>
      <path
        className="twinkle"
        d={`M0 -${r} Q1 -1 ${r} 0 Q1 1 0 ${r} Q-1 1 -${r} 0 Q-1 -1 0 -${r}Z`}
        fill={color}
        strokeWidth="1.8"
      />
    </g>
  );
}
export function Scene({ title, height, children, css = "", bg = ground }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1000"
      height={height}
      viewBox={"0 0 1000 " + height}
      role="img"
    >
      <title>{title}</title>
      <style>{`
 text {font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}
 .sc-blink,.twinkle,.spin,.reverse{transform-box:fill-box;transform-origin:center}
 .sc-blink{animation:blink 4.7s infinite}
 @keyframes blink{0%,43%,47%,100%{transform:scaleY(1)}45%{transform:scaleY(.08)}}
 .sc-wave{animation:wave 3.6s infinite}
 @keyframes wave{0%,45%,100%{transform:rotate(0)}8%,24%,40%{transform:rotate(11deg)}16%,32%{transform:rotate(-12deg)}}
 .sc-type{animation:type .36s ease-in-out infinite alternate}
 @keyframes type{to{transform:rotate(8deg)}}
 .sc-steam{animation:steam 2.4s infinite}
 @keyframes steam{0%,100%{opacity:0}40%{opacity:.8}100%{transform:translate(5px,-12px)}}
 .twinkle{animation:twinkle 2s infinite alternate ease-in-out}
 @keyframes twinkle{to{transform:scale(.55) rotate(38deg)}}
 .spin{animation:spin 4s linear infinite}
 .reverse{animation:spin 5s linear infinite reverse}
 @keyframes spin{to{transform:rotate(360deg)}}
 .bob{animation:bob 1.9s ease-in-out infinite alternate}
 @keyframes bob{to{transform:translateY(-6px)}}
 ${css}
 @media(prefers-reduced-motion:reduce){*{animation:none!important}}
 `}</style>
      <rect width="1000" height={height} fill={bg} rx="18" />
      <g fill="none" stroke={ink} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </g>
    </svg>
  );
}
