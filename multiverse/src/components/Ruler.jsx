import { Box } from "@mui/material";
import { avgSx, barSx, labSx, markSx, trackSx } from "../aiCSS/ruler";
import { formatScientific } from "../utils";

const Ruler = ({ name, label, unit, value, all, colour }) => {
  const logs = [];
  let min = 1e50,
    max = -1e50,
    avg = 0;
  for (let i = 0; i < all.length; i++) {
    if (all[i] > 0) {
      logs.push(Math.log10(all[i]));
      avg += Math.log10(all[i]);
    }
    if (Math.log10(all[i]) < min) min = Math.log10(all[i]);
    if (Math.log10(all[i]) > max) max = Math.log10(all[i]);
  }
  avg /= logs.length;

  function position(l) {
    return max === min ? "50%" : ((l - min) / (max - min)) * 100 + "%";
  }

  return (
    <Box>
      <Box sx={labSx}>
        <Box>
          {name}: {label}
        </Box>
        <Box>
          {formatScientific(value)} {unit}
        </Box>
      </Box>
      <Box sx={trackSx}>
        <Box sx={barSx}></Box>
        <Box sx={{ ...avgSx, left: position(avg) }}></Box>
        <Box
          sx={{ ...markSx(colour), left: position(Math.log10(value)) }}
        ></Box>
      </Box>
      <Box sx={labSx}>
        <Box>min: {formatScientific(10 ** min)}</Box>
        <Box>max: {formatScientific(10 ** max)}</Box>
      </Box>
    </Box>
  );
};

export default Ruler;
