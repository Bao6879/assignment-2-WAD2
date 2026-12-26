import { useQuery } from "@tanstack/react-query";
import { getEvents, getMyStats, getUniverses } from "../../api/helper";
import { useContext, useState } from "react";
import { AuthContext } from "../contexts/authContext";
import { WatchlistContext } from "../contexts/watchlistContext";
import {
  avatarSx,
  bioSx,
  cardSx,
  godNameSx,
  headingSx,
  linksSx,
  ownerSx,
  pageSx,
  rankSx,
  rowSx,
  sectionSx,
  statGridSx,
  statLabelSx,
  statSx,
} from "../aiCSS/account";
import { Box, Button, TextField, ToggleButtonGroup } from "@mui/material";
import darkTheme from "../theme";
import { mainSx } from "../aiCSS/multiversePage";
import { statNumberSx } from "../aiCSS/universeCard";
import { Link } from "react-router";
import PasswordForm from "../components/PasswordForm";

const AccountPage = () => {
  const authContext = useContext(AuthContext);
  const watchlistContext = useContext(WatchlistContext);
  const [editingBio, setEditingBio] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);

  const { god, canWrite, logout } = authContext;

  const { universeData } = useQuery({
    queryKey: ["universes", { godId: god._id }],
    queryFn: getUniverses({ godId: god._id }),
  });

  const { eventData } = useQuery({
    queryKey: ["events", { godId: god._id }],
    queryFn: getEvents({ godId: god._id }),
  });

  const { commentData } = useQuery({
    queryKey: ["myStats"],
    queryFn: getMyStats(),
  });

  const universes = universeData.data.length;
  const events = eventData.data.length;
  const comments = commentData.data.comments;
  const watching = watchlistContext.watchlist.length;
  let galaxies = 0,
    systems = 0;
  for (let i in universes) {
    galaxies += universes[i].galaxyCount;
    systems += universes[i].systemCount;
  }

  return (
    <>
      <Box sx={pageSx}>
        <Box sx={cardSx}>
          {god.image ? (
            <Box>
              <Box
                component="img"
                sx={avatarSx(darkTheme.palette.rank[god.rank])}
              ></Box>
            </Box>
          ) : (
            <Box sx={avatarSx(darkTheme.palette.rank[god.rank])}>
              {god.name[0]}
            </Box>
          )}
        </Box>
        <Box sx={rankSx}>
          God rank {god.rank} {god.honoraryCouncil ? "(Honorary Council)" : ""}
        </Box>
        <Box sx={godNameSx(darkTheme.palette.rank[god.rank])}>{god.name}</Box>
        <Box sx={ownerSx}>{god.fullTitle}</Box>
        {editingBio ? (
          <>
            <TextField multiline minRows={4} fullWidth></TextField>
            <Button>Save</Button>
            <Button onClick={setEditingBio(false)}>Cancel</Button>
          </>
        ) : (
          <>
            <Box sx={bioSx}>{god.bio ? god.bio : "No bio yet."}</Box>
            <Button onClick={setEditingBio(true)}>Edit bio</Button>
          </>
        )}
        <Button onClick={logout}>Log out</Button>
      </Box>
      <Box sx={mainSx}>
        <Box sx={sectionSx}>
          <Box sx={headingSx}>Your stats!</Box>
          <Box sx={statGridSx}>
            <Box sx={statSx}>
              <Box sx={statNumberSx}>{universes}</Box>
              <Box sx={statLabelSx}>Universes</Box>
            </Box>
            <Box sx={statSx}>
              <Box sx={statNumberSx}>{galaxies}</Box>
              <Box sx={statLabelSx}>Galaxies</Box>
            </Box>
            <Box sx={statSx}>
              <Box sx={statNumberSx}>{systems}</Box>
              <Box sx={statLabelSx}>Systems</Box>
            </Box>
            <Box sx={statSx}>
              <Box sx={statNumberSx}>{watching}</Box>
              <Box sx={statLabelSx}>Universes in watchlist</Box>
            </Box>
            <Box sx={statSx}>
              <Box sx={statNumberSx}>{comments}</Box>
              <Box sx={statLabelSx}>Comments</Box>
            </Box>
            <Box sx={statSx}>
              <Box sx={statNumberSx}>{events}</Box>
              <Box sx={statLabelSx}>Events</Box>
            </Box>
          </Box>
          <Box sx={linksSx}>
            <Button component={Link} to={"/"}>
              My universes
            </Button>
            <Button component={Link} to={"/account/watchlist"}>
              Watchlist
            </Button>
          </Box>
        </Box>
        <Box sx={sectionSx}>
          <Box sx={headingSx}>Account</Box>
          <Box sx={rowSx}>Username: {god.username}</Box>
          <Box sx={rowSx}>
            Password: *******
            <Button onClick={setChangingPassword(true)}>Change</Button>
          </Box>
          {changingPassword ? <PasswordForm></PasswordForm> : null}
        </Box>
        {canWrite ? null : (
          <Box sx={sectionSx}>
            <Box sx={headingSx}>Redeem a code</Box>
            <TextField label="Code"></TextField>
            <Button>Redeem</Button>
          </Box>
        )}
        <Box sx={sectionSx}>
          <Box sx={headingSx}>Settings</Box>
          <Box sx={rowSx}>
            Multiverse view:{" "}
            <ToggleButtonGroup>
              <ToggleButton value="detailed">Detailed</ToggleButton>
              <ToggleButton value="compact">Compact</ToggleButton>
            </ToggleButtonGroup>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default AccountPage;
