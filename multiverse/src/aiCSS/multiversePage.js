import { line, dim } from "./universeCard";
const yellow = "#fddb3a";

export const searchWrapSx = {
  position: "relative",
  flex: "1 1 420px",
  maxWidth: 640,
  minWidth: 240,
};
export const searchIconSx = {
  position: "absolute",
  left: 16,
  top: "50%",
  transform: "translateY(-50%)",
  width: 20,
  height: 20,
  color: "#55556a",
  pointerEvents: "none",
};
export const searchInputSx = {
  width: "100%",
  height: 48,
  p: "0 18px 0 46px",
  borderRadius: "12px",
  border: 0,
  backgroundColor: "#ececf4",
  color: "#12121c",
  fontSize: 16,
  boxShadow: "0 6px 20px -8px #000",
  "&::placeholder": { color: "#6a6a80" },
  "&:focus": {
    outline: "none",
    boxShadow: `0 0 0 3px ${yellow}88, 0 6px 20px -8px #000`,
  },
};

export const hbtnSx = (open) => ({
  height: 48,
  display: "inline-flex",
  alignItems: "center",
  gap: "8px",
  p: "0 16px",
  borderRadius: "12px",
  border: "1px solid " + (open ? yellow : line),
  backgroundColor: "#151522",
  color: open ? yellow : "#e9e9f2",
  fontSize: 15,
  fontWeight: 600,
  textTransform: "none",
  flexShrink: 0,
  transition: "border-color .2s, color .2s, transform .2s",
  "&:hover": {
    borderColor: yellow,
    color: yellow,
    transform: "translateY(-2px)",
    backgroundColor: "#151522",
  },
});
export const badgeSx = {
  backgroundColor: yellow,
  color: "#111",
  borderRadius: "999px",
  fontSize: 12,
  fontWeight: 800,
  minWidth: 20,
  height: 20,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  p: "0 6px",
};

export const toggleSx = {
  display: "flex",
  border: "1px solid " + line,
  borderRadius: "12px",
  overflow: "hidden",
  height: 48,
  flexShrink: 0,
};
export const toggleBtnSx = (on) => ({
  backgroundColor: on ? "#2a2a44" : "#151522",
  color: on ? "#e9e9f2" : dim,
  p: "0 16px",
  fontSize: 14,
  fontWeight: 600,
  textTransform: "none",
  borderRadius: 0,
  minWidth: 0,
  "&:hover": { backgroundColor: on ? "#2a2a44" : "#1c1c2e" },
});

export const mainSx = { p: "22px 24px 60px", maxWidth: 1500, mx: "auto" };
export const fpanelSx = {
  mt: "16px",
  mb: "16px",
  p: "16px 20px",
  display: "flex",
  gap: "16px",
  alignItems: "flex-end",
  flexWrap: "wrap",
  border: "1px solid " + line,
  borderRadius: "14px",
}; // see-through background comes from your theme's Paper
export const fLabelSx = {
  display: "flex",
  flexDirection: "column",
  gap: "5px",
  fontSize: 11,
  color: dim,
  textTransform: "uppercase",
  letterSpacing: ".08em",
};
export const fSelectSx = { minWidth: 190 };
export const clearSx = {
  ml: "auto",
  border: "1px solid " + line,
  color: dim,
  borderRadius: "8px",
  p: "8px 14px",
  fontSize: 13,
  textTransform: "none",
  "&:hover": { color: "#e9e9f2", borderColor: "#ffffff55" },
};
export const countSx = { color: dim, fontSize: 13, mb: "14px" };
