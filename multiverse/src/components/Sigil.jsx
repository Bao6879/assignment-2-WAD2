import { sigilSx } from "../aiCSS/registry";
import { sigilHue } from "../utils";
import { Box } from "@mui/material";

const Sigil = ({ civ, size }) => {
  const color =
    civ.status === "Extinct"
      ? "#8a8aa3"
      : "hsl(" + sigilHue(civ._id) + ",85%,70%)";
  return <Box sx={sigilSx(color, size)}>{civ.name[0]}</Box>;
};

export default Sigil;
