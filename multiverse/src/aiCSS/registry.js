export const splitSx = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
  gap: "24px",
  alignItems: "start",
};
export const panelSx = {
  position: { md: "sticky" },
  top: { md: 146, xl: 76 },
  maxHeight: { md: "calc(100vh - 160px)", xl: "calc(100vh - 90px)" },
  overflow: "auto",
  borderRadius: "16px",
};
export const sigilSx = (colour, size) => ({
  width: size,
  height: size,
  flexShrink: 0,
  borderRadius: "50%",
  border: `2px solid ${colour}`,
  color: colour,
  boxShadow: `0 0 8px ${colour}`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontWeight: 800,
  fontSize: size / 2.4,
});
export const recordRowSx = (selected, hue) => ({
  display: "grid",
  gridTemplateColumns: "190px 1fr auto",
  minHeight: 112,
  mb: "12px",
  borderRadius: "14px",
  overflow: "hidden",
  textDecoration: "none",
  color: "inherit",
  cursor: "pointer",
  border: "1px solid",
  borderColor: selected ? `hsl(${hue},80%,60%)` : "rgba(255,255,255,.08)",
  bgcolor: "background.paper",
});
export const thumbSx = (hue) => ({
  position: "relative",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "2px",
  background: `radial-gradient(120% 120% at 30% 20%, hsl(${hue},55%,22%), hsl(${(hue + 60) % 360},45%,8%) 70%)`,
});
export const rankSx = {
  position: "absolute",
  top: 8,
  left: 8,
  bgcolor: "rgba(0,0,0,.55)",
  px: "9px",
  py: "2px",
  borderRadius: "6px",
  fontWeight: 800,
  fontSize: 15,
};
export const midSx = {
  p: "14px 18px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  gap: "3px",
  minWidth: 0,
};
export const rightSx = {
  px: "18px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  minWidth: 96,
};
export const rowTitleSx = { fontSize: 21, fontWeight: 700, lineHeight: 1.15 };
export const bySx = { fontSize: 13, color: "text.secondary" };
export const bigSx = { fontSize: 30, fontWeight: 800, lineHeight: 1 };
export const smallSx = {
  fontSize: 11,
  color: "text.secondary",
  textTransform: "uppercase",
};
export const bodySx = { p: "22px 24px 28px" };
export const headSx = {
  display: "flex",
  gap: "18px",
  alignItems: "center",
  mb: "18px",
};
export const fileSx = {
  fontFamily: "Consolas, monospace",
  fontSize: 11,
  color: "text.secondary",
  letterSpacing: ".08em",
};
export const headTitleSx = {
  fontSize: 28,
  fontWeight: 700,
  lineHeight: 1.1,
  m: "4px 0 8px",
};
export const stampSx = (colour) => ({
  display: "inline-block",
  border: `2px solid ${colour}`,
  color: colour,
  px: "10px",
  py: "2px",
  borderRadius: "4px",
  fontFamily: "Consolas, monospace",
  fontSize: 12,
  textTransform: "uppercase",
  transform: "rotate(-2deg)",
});
export const kvSx = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "8px",
  mb: "18px",
};
export const kvBoxSx = {
  bgcolor: "rgba(255,255,255,.03)",
  border: "1px solid rgba(255,255,255,.08)",
  borderRadius: "10px",
  p: "9px 12px",
  fontSize: 12,
  color: "text.secondary",
};
export const kvValueSx = {
  fontSize: 16,
  fontWeight: 600,
  color: "text.primary",
};
export const subHeadSx = {
  fontSize: 12,
  textTransform: "uppercase",
  letterSpacing: ".08em",
  color: "text.secondary",
  m: "16px 0 8px",
};
export const drowSx = {
  display: "flex",
  gap: "12px",
  alignItems: "center",
  p: "9px 12px",
  mb: "6px",
  border: "1px solid rgba(255,255,255,.08)",
  borderRadius: "10px",
  textDecoration: "none",
  color: "inherit",
};
export const docSx = {
  fontFamily: "Georgia, serif",
  fontSize: 16,
  lineHeight: 1.6,
  mb: "18px",
};
export const tierSx = (colour, size) => ({
  width: size,
  height: size,
  borderRadius: "50%",
  border: `2px solid ${colour}`,
  color: colour,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontFamily: "Georgia, serif",
  fontWeight: 800,
  fontSize: size / 2.6,
  flexShrink: 0,
});
export const CIV_STATUS_COLOR = {
  "Active Conflict": "#ff4d6d",
  Stable: "#5effa8",
  Unstable: "#ffc857",
  Extinct: "#8a8aa3",
};
export const TIER_COLOR = {
  1: "#ff4d6d",
  2: "#ff9f43",
  3: "#ffc857",
  4: "#5effa8",
  5: "#5ec8ff",
  6: "#b48cff",
  7: "#8a8aa3",
};
