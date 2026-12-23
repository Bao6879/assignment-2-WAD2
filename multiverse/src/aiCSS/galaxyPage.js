import { factsSx } from "./universePage";

export const clusterSx = { fontSize: 14, color: "text.secondary" };
export const threeFactsSx = {
  ...factsSx,
  gridTemplateColumns: "repeat(3, 1fr)",
};
export const infoRowSx = {
  ...factsSx,
  gridTemplateColumns: "repeat(3, 1fr)",
  mt: "20px",
};
export const infoValueSx = {
  fontSize: 13,
  mt: "2px",
  color: "text.primary",
  textTransform: "none",
};
export const STAR_COLOR = {
  O: "#9bb0ff",
  B: "#aabfff",
  A: "#d4ddff",
  F: "#fbf8ff",
  G: "#ffe39a",
  K: "#ffbe72",
  M: "#ff8a5c",
};
export const civHomeSx = { color: "#5ef0d0" };
