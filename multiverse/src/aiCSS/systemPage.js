import { factsSx } from "./universePage";

export const fourFactsSx = {
  ...factsSx,
  gridTemplateColumns: "repeat(4, 1fr)",
};
export const singleColumnSx = {
  display: "grid",
  gap: "14px",
  alignContent: "start",
};
export const subLineSx = {
  gridColumn: "1 / -1",
  fontSize: 12,
  color: "text.secondary",
  pl: 2,
};
export const PLANET_COLOR = {
  Terrestrial: "#8c9db0",
  "Gas Giant": "#d8b48a",
  Dwarf: "#a3968c",
  Ocean: "#3f7fd8",
  "Ice Giant": "#8fd6ea",
  "Super-Earth": "#78a070",
  Lava: "#e0582e",
  Desert: "#d6b06a",
  Frozen: "#dcecff",
};
