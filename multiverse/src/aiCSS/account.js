const line = "1px solid rgba(255,255,255,.08)";
const glass = "rgba(14,14,24,.72)";

export const pageSx = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", md: "320px 1fr" },
  gap: "26px",
  alignItems: "start",
  maxWidth: 1120,
  mx: "auto",
  p: "36px 24px 60px",
};
export const cardSx = {
  position: { md: "sticky" },
  top: { md: 90 },
  background: glass,
  border: line,
  borderRadius: "18px",
  p: "28px 24px",
  textAlign: "center",
};
export const avatarSx = (colour) => ({
  width: 112,
  height: 112,
  mx: "auto",
  mb: "14px",
  borderRadius: "50%",
  display: "grid",
  placeItems: "center",
  objectFit: "cover",
  fontSize: 46,
  fontWeight: 800,
  color: colour,
  border: `2px solid ${colour}`,
  boxShadow: `0 0 40px -12px ${colour}`,
});
export const rankSx = {
  fontSize: 11,
  letterSpacing: ".1em",
  color: "text.secondary",
};
export const godNameSx = (colour) => ({
  fontSize: 26,
  fontWeight: 700,
  color: colour,
  m: "6px 0 4px",
});
export const ownerSx = { fontSize: 14, color: "text.secondary" };
export const bioSx = {
  m: "18px 0 8px",
  p: "10px 12px",
  textAlign: "left",
  fontSize: 15,
  lineHeight: 1.55,
  border: "1px dashed rgba(255,255,255,.15)",
  borderRadius: "10px",
};
export const mainSx = { display: "flex", flexDirection: "column", gap: "18px" };
export const sectionSx = {
  background: glass,
  border: line,
  borderRadius: "18px",
  p: "22px 24px",
};
export const headingSx = {
  fontSize: 13,
  textTransform: "uppercase",
  letterSpacing: ".1em",
  color: "text.secondary",
  mb: "14px",
};
export const statGridSx = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "10px",
};
export const statSx = {
  background: "rgba(255,255,255,.03)",
  border: line,
  borderRadius: "12px",
  p: "14px",
};
export const statNumberSx = { fontSize: 28, fontWeight: 700 };
export const statLabelSx = { fontSize: 13, color: "text.secondary" };
export const rowSx = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", sm: "180px 1fr" },
  alignItems: "center",
  py: "11px",
  borderBottom: line,
};
export const linksSx = { display: "flex", gap: "10px", mt: "14px" };

export const eggSx = {
  display: "block",
  minWidth: 0,
  width: 14,
  height: 14,
  p: 0,
  mx: "auto",
  mt: 1,
  borderRadius: "50%",
  background: "rgba(255,255,255,.04)",
  "&:hover": { background: "rgba(255,255,255,.1)" },
};
