/** Giventa public site design tokens (generated from tokens.json). */

export const colors = {
  "royal": "#0b3b8c",
  "deep": "#082e70",
  "panel": "#0f469e",
  "cobalt": "#1450ae",
  "azure": "#1257bc",
  "feature": "#1a5fc4",
  "glow": "#1c6ad8",
  "lime": "#c6e21a",
  "lime-text": "#d4ec3a",
  "ink": "#0a2348",
  "text": "#f2f8ff",
  "muted": "#cfe1f8",
  "stroke": "#a9ceff",
  "line": "#2559a8",
  "line-strong": "#3a74c8",
  "line-control": "#8db9f0",
  "error": "#ffd3c7",
  "error-line": "#ffb3a1"
} as const;

export const fontFamily = "'Mona Sans', 'Segoe UI', system-ui, sans-serif";

export const typeScale = {
  "display": {
    "fontSize": "clamp(42px, 5.2vw, 76px)",
    "lineHeight": 1,
    "fontWeight": 640,
    "fontStretch": "118%",
    "letterSpacing": "-0.035em"
  },
  "h2": {
    "fontSize": "clamp(34px, 4vw, 58px)",
    "lineHeight": 1.04,
    "fontWeight": 620,
    "fontStretch": "115%",
    "letterSpacing": "-0.028em"
  },
  "statement": {
    "fontSize": "clamp(26px, 2.8vw, 40px)",
    "lineHeight": 1.24,
    "fontWeight": 520,
    "fontStretch": "100%",
    "letterSpacing": "-0.02em"
  },
  "h3": {
    "fontSize": "28px",
    "lineHeight": 1.15,
    "fontWeight": 620,
    "fontStretch": "110%",
    "letterSpacing": "-0.015em"
  },
  "lead": {
    "fontSize": "20px",
    "lineHeight": 1.5,
    "fontWeight": 400,
    "fontStretch": "100%",
    "letterSpacing": "0"
  },
  "body": {
    "fontSize": "18px",
    "lineHeight": 1.55,
    "fontWeight": 400,
    "fontStretch": "100%",
    "letterSpacing": "0"
  },
  "small": {
    "fontSize": "17px",
    "lineHeight": 1.55,
    "fontWeight": 400,
    "fontStretch": "100%",
    "letterSpacing": "0"
  }
} as const;

export const layout = {
  "section-y": "clamp(72px, 8.4vw, 120px)",
  "gutter": "clamp(20px, 2.4vw, 32px)",
  "container": "1360px",
  "radius": "6px",
  "radius-card": "10px"
} as const;
