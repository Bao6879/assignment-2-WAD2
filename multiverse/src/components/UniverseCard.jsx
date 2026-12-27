import { Box, Typography } from "@mui/material";
import { dimPage, formatScientific, getGodColor, lightPage } from "../utils";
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
  tileSx,
  tileSimSx,
  tileBodySx,
  tileMetaSx,
} from "../aiCSS/universeCard";
import darkTheme from "../theme";
import WatchButton from "./WatchButton";
import NotifyButton from "./NotifyButton";
import { useEffect } from "react";
import UniverseSim from "./UniverseSim";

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
  number,
  view,
  _id,
  showNotify = false,
}) => {
  const realValue = { c: 299792458, G: 6.6743e-11, B: 1, T: 1, D: 1, M: 1 };
  const rankColour = darkTheme.palette.rank[godData.rank];
  useEffect(() => {
    return () => dimPage();
  }, []);
  function ratioKind(value, usual) {
    if (Math.abs(Math.log10(value / usual)) < 0.02) return "same";
    return value > usual ? "up" : "down";
  }
  return view === "detailed" ? (
    <Box
      sx={{ ...rowSx(rankColour), textDecoration: "none", color: "inherit" }}
      component={Link}
      to={`/universes/${_id}`}
      onMouseEnter={(e) => lightPage(_id, status, e.currentTarget)}
      onMouseLeave={() => dimPage()}
    >
      <Box sx={cardSx(rankColour)}>
        <Box sx={{ display: "flex", alignItems: "center", my: -1 }}>
          <Box sx={{ ...numSx, mr: "auto" }}>#{number}</Box>
          {showNotify ? <NotifyButton universeId={_id}></NotifyButton> : null}
          <WatchButton universeId={_id}></WatchButton>
        </Box>

        <Typography variant="h2" sx={nameSx}>
          {name}
        </Typography>
        <Box
          sx={{
            ...ownerSx,
            color: getGodColor(godData.rank, godData.honoraryCouncil),
          }}
        >
          Owned by {godData.name}, rank {godData.rank}
        </Box>
        <Box sx={chipsSx}>
          <Box
            sx={{
              ...chipSx,
              color: STATUS_COLOR[status],
              fontWeight: 700,
              borderColor: STATUS_COLOR[status] + "55",
            }}
          >
            Status: {status}
          </Box>
          <Box sx={chipSx}>Created {formatScientific(creationDate)} AC</Box>
        </Box>
        <Box sx={constsSx}>
          {physicalConstants.map((k) => {
            const kind = ratioKind(k.value, realValue[k.name]);
            return (
              <Box sx={kSx} key={k.name}>
                <Box component="span" sx={kLabelSx}>
                  {k.name}
                </Box>
                <Box component="span" sx={{ color: ratioColor[kind] }}>
                  {formatScientific(k.value / realValue[k.name])}
                </Box>
              </Box>
            );
          })}
        </Box>
        <Box sx={statsSx}>
          <Box sx={statLabelSx}>
            <Box sx={statNumberSx}>{galaxyCount}</Box>
            Galaxies
          </Box>
          <Box sx={statLabelSx}>
            <Box sx={statNumberSx}>{systemCount}</Box>
            Systems
          </Box>
          <Box sx={statLabelSx}>
            <Box sx={statNumberSx}>{civilizationCount}</Box>
            Civs
          </Box>
          <Box sx={statLabelSx}>
            <Box sx={statNumberSx}>{eventCount}</Box>
            Events
          </Box>
        </Box>
      </Box>
      <UniverseSim id={_id}></UniverseSim>
    </Box>
  ) : (
    <Box
      sx={{ ...tileSx(rankColour), textDecoration: "none", color: "inherit" }}
      component={Link}
      to={`/universes/${_id}`}
      onMouseEnter={(e) => lightPage(_id, status, e.currentTarget)}
      onMouseLeave={() => dimPage()}
    >
      <Box sx={tileSimSx}>
        <UniverseSim id={_id}></UniverseSim>
      </Box>
      <Box sx={tileBodySx}>
        <WatchButton universeId={_id}></WatchButton>
        {showNotify ? <NotifyButton universeId={_id}></NotifyButton> : null}
        <Typography variant="h3" sx={{ fontSize: 16, m: "0 0 2px" }}>
          {name}
        </Typography>
        <Typography
          sx={{
            fontSize: 12,
            m: "0 0 2px",
            color: getGodColor(godData.rank, godData.honoraryCouncil),
          }}
        >
          Owned by: {godData.name}
        </Typography>
        <Box sx={tileMetaSx}>
          <Box
            sx={{
              color: STATUS_COLOR[status],
            }}
          >
            Status: {status}
          </Box>
          <Box>
            {galaxyCount} gal, {eventCount} ev
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default UniverseCard;
