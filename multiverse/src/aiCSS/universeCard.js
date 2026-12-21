// CLAUDE PROVIDED THIS CODE
import { alpha } from "@mui/material";

export const line = "#24243a",
  dim = "#8a8aa3";

export const STATUS_COLOR = {
  Stable: "#5effa8",
  "Active Conflict": "#ff4d6d",
  "Early Heat Death": "#7cc8ff",
  "In Big Rip": "#ff9f43",
  "Early Big Rip": "#ffc857",
  Dying: "#c084fc",
  "Late Heat Death": "#4a7fc1",
  "In Heat Death": "#5aa9e6",
  "Late Big Rip": "#ff7b3a",
  "Early Vacuum Decay": "#ff9ad5",
  "In Vacuum Decay": "#ff5fc0",
  "Late Vacuum Decay": "#e0338f",
  Forming: "#5ec8ff",
  Dead: dim,
};

export const rowSx = (rank) => ({
  display: "grid",
  gridTemplateColumns: "380px 1fr",
  height: "380px",
  mb: "22px",
  borderRadius: "18px",
  overflow: "hidden",
  border: "1px solid " + line,
  transition: "transform .25s, border-color .25s, box-shadow .25s",
  "&:hover": {
    transform: "translateY(-2px)",
    borderColor: rank,
    boxShadow: `0 0 40px -12px ${rank}`,
  },
});

export const cardSx = (rank) => ({
  p: "22px 24px",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  borderRight: "1px solid " + line,
  background: `radial-gradient(120% 70% at 0% 0%, ${alpha(rank, 0.14)}, transparent 60%)`,
});

export const numSx = {
  color: dim,
  fontWeight: 700,
  fontSize: 13,
  letterSpacing: ".1em",
};
export const nameSx = {
  fontSize: 30,
  fontWeight: 800,
  lineHeight: 1.05,
  m: 0,
  wordBreak: "break-word",
};
export const ownerSx = { fontSize: 14, color: dim };

export const chipsSx = { display: "flex", flexWrap: "wrap", gap: "6px" };
export const chipSx = {
  fontSize: 12,
  p: "3px 9px",
  borderRadius: "999px",
  border: "1px solid " + line,
  backgroundColor: "#171726",
  whiteSpace: "nowrap",
};

export const constsSx = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "6px",
  mt: "2px",
};
export const kSx = {
  backgroundColor: "#151522",
  border: "1px solid " + line,
  borderRadius: "8px",
  p: "5px 8px",
  fontSize: 12,
};
export const kLabelSx = { fontStyle: "normal", color: dim, mr: "4px" };
export const ratioColor = { up: "#ffb36b", down: "#7cc8ff", same: dim };

export const statsSx = {
  mt: "auto",
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)",
  gap: "6px",
  textAlign: "center",
};
export const statLabelSx = {
  fontSize: 11,
  color: dim,
  textTransform: "uppercase",
  letterSpacing: ".06em",
};
export const statNumberSx = {
  display: "block",
  fontSize: 20,
  color: "#e9e9f2",
  letterSpacing: 0,
};

export const gridSx = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))",
  gap: "18px",
};
export const tileSx = (rank) => ({
  borderRadius: "12px",
  overflow: "hidden",
  border: "1px solid " + line,
  transition: "transform .2s, border-color .2s",
  "&:hover": { transform: "translateY(-3px)", borderColor: rank },
});
export const tileSimSx = { height: 130 };
export const tileBodySx = { p: "10px 12px 12px" };
export const tileMetaSx = {
  display: "flex",
  justifyContent: "space-between",
  mt: "8px",
  fontSize: 12,
  color: dim,
};
