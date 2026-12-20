import { Box, Typography } from "@mui/material";
import { formatScientific } from "../utils";
import { Link } from "react-router";
import {
  rowSx,
  cardSx,
  numSx,
  nameSx,
  ownerSx,
  chipsSx,
  STATUS_COLOR,
  chipSx,
  constsSx,
  kSx,
  kLabelSx,
  ratioColor,
  statsSx,
  statLabelSx,
  statNumberSx,
  gridSx,
  tileSx,
  tileSimSx,
  tileBodySx,
  tileMetaSx,
} from "../aiCSS/universeCard";
import darkTheme from "../theme";

const UniverseCard = ({
  name,
  status,
  creationDate,
  physicalConstants,
  galaxyCount,
  systemCount,
  civilizationCount,
  eventCount,
  godData,
  owner,
  number,
  view,
  _id,
}) => {
  const realValue = { c: 299792458, G: 6.6743e-11 };
  return view === "detailed" ? (
    <Box sx={rowSx(godData.rank)} component={Link} to={`/universe/${_id}`}>
      <Box sx={cardSx(godData.rank)}>
        <Box sx={numSx}>#{number}</Box>
        <Typography variant="h2" sx={nameSx}>
          {name}
        </Typography>
        <Box sx={{ ...ownerSx, color: darkTheme.palette.rank[godData.rank] }}>
          Owned by {owner}, rank {godData.rank}
        </Box>
        <Box sx={chipsSx}>
          <Box
            sx={{
              ...chipSx,
              color: STATUS_COLOR[status],
            }}
          >
            Status: {status}
          </Box>
          <Box sx={chipSx}>
            Created {formatScientific(creationDate)} years after the Creation
          </Box>
          <Box sx={constsSx}>
            {physicalConstants.map((k) => (
              <Box sx={kSx}>
                <Box sx={kLabelSx}>{k.name}</Box>
                <Box sx={ratioColor}>
                  {k.name === "c" || k.name === "G"
                    ? formatScientific(k.value / realValue[k.name])
                    : formatScientific(k.value)}
                </Box>
              </Box>
            ))}
          </Box>
          <Box sx={statsSx}>
            <Box sx={statLabelSx}></Box>
          </Box>
        </Box>
      </Box>
      <Box> Simulation here</Box>
    </Box>
  ) : (
    <Box
      sx={tileSx(godData.rank)}
      component={Link}
      to={`/universe/${_id}`}
    ></Box>
  );
};

export default UniverseCard;
