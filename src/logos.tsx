import React from "react";
import { ink } from "./scene";
export const logos = {
  portfolio: (
    <g fill="none" stroke={ink} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
      <rect x="1" y="2" width="22" height="20" rx="3" fill="#f2f5f1" />
      <path d="M1 8h22M5 5h1m3 0h1M8 12l-3 3 3 3m8-6 3 3-3 3m-3-7-2 8" />
    </g>
  ),
  models: (
    <g stroke="#9d6410" strokeWidth=".9" strokeLinecap="round">
      <circle cx="12" cy="11" r="10.5" fill="#ffcf48" />
      <g fill={ink} stroke="none">
        <ellipse cx="8" cy="8" rx="1.4" ry="1.7" />
        <ellipse cx="16" cy="8" rx="1.4" ry="1.7" />
        <path d="M8 11q4 1.5 8 0-4 9-8 0" />
      </g>
      {[0, 1].map((i) => (
        <path
          key={i}
          transform={i ? "translate(24 0) scale(-1 1)" : ""}
          d="M1 18q-1-2 1-2l2 1-1-3q0-2 2-1l2 3v-2q2-1 2 2l2 4q-3 5-7 1z"
          fill="#ffda59"
        />
      ))}
    </g>
  ),
  linkedin: (
    <path
      fill="#0867ae"
      d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
    />
  ),
  x: (
    <path
      fill="#111"
      d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"
    />
  ),
  dev: (
    <g>
      <rect width="24" height="21" y="1.5" rx="3" fill={ink} />
      <path
        d="M3 8v8h2q2 0 2-2v-4q0-2-2-2zM14 8h-4v8h4m-4-4h3m3-4 2.4 8L21 8"
        strokeWidth="1.7"
        stroke="white"
        strokeLinejoin="round"
        fill="none"
      />
    </g>
  ),
  medium: (
    <g fill={ink}>
      <circle cx="6.6" cy="12" r="6.6" />
      <ellipse cx="17.3" cy="12" rx="3.35" ry="6.3" />
      <ellipse cx="22.7" cy="12" rx="1.15" ry="5.7" />
    </g>
  ),
  kaggle: <path d="M6 2v20M18 8 6 17m5-3 8 8" stroke="#087eae" strokeWidth="3.4" strokeLinecap="round" />,
  stack: (
    <g fill="none">
      <path stroke="#45545e" strokeWidth="2.2" d="M2 15v8h18v-8" />
      <path stroke="#d85a00" strokeWidth="2.4" d="M5 19h12M5 14l12 2M7 9l11 4m-8-9 10 7m-5-10 7 7" />
    </g>
  ),
  codepen: (
    <path
      fill="none"
      stroke={ink}
      strokeWidth="2.1"
      strokeLinejoin="round"
      d="M1 8.5 12 1l11 7.5v7L12 23 1 15.5zM1 8.5 12 16l11-7.5M1 15.5 12 8l11 7.5M12 1v7m0 8v7"
    />
  ),
  instagram: (
    <g>
      <linearGradient id="photo" x2=".6" y2="1">
        <stop stopColor="#6d41b2" />
        <stop offset=".55" stopColor="#d42c73" />
        <stop offset="1" stopColor="#e78516" />
      </linearGradient>
      <rect width="24" height="24" rx="7" fill="url(#photo)" />
      <rect x="4" y="4" width="16" height="16" rx="5" stroke="white" strokeWidth="1.8" fill="none" />
      <circle r="3.9" cx="12" cy="12" fill="none" stroke="white" strokeWidth="1.8" />
      <circle cx="17.4" cy="6.8" r="1" fill="white" />
    </g>
  ),
  google: (
    <g strokeWidth="4.8" strokeLinecap="round">
      <path d="M2 12l7-5" stroke="#df473e" />
      <path d="M2 12l7 5" stroke="#407bdf" />
      <path d="M22 12l-7 5" stroke="#ecae15" />
      <path d="M22 12l-7-5" stroke="#24864e" />
    </g>
  ),
};
