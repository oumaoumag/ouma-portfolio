export const T = {
  bg: "#0A0D08",
  surface: "#111610",
  card: "#181E13",
  border: "#2A3320",
  gold: "#D4A017",
  goldHi: "#F5C842",
  ember: "#E8521A",
  ember2: "#FF8C42",
  teal: "#0ABFA3",
  green: "#00BD59",
  bone: "#EDE7D9",
  muted: "#8A9E7A",
};

export const SINGLETONS = [
  { id: "homepage", label: "Homepage", icon: "🏠", accent: T.gold },
  { id: "about", label: "About", icon: "👤", accent: T.teal },
];

export const SECTIONS = [
  { id: "projects", label: "Projects & Events", icon: "🗂️", accent: T.teal },
  { id: "articles", label: "Articles", icon: "📝", accent: T.gold },
  { id: "skills", label: "Skills", icon: "⚡", accent: T.ember },
];

export const MEDIA_CATEGORIES = ["Photography", "Film", "Art Direction"];

export const INPUT = {
  width: "100%",
  padding: "10px 12px",
  background: T.card,
  border: `1px solid ${T.border}`,
  borderRadius: 6,
  color: T.bone,
  fontSize: 13,
};

export const LABEL = {
  display: "block",
  fontSize: 11,
  color: T.muted,
  marginBottom: 6,
  fontFamily: "Space Mono, monospace",
  letterSpacing: "0.05em",
};
