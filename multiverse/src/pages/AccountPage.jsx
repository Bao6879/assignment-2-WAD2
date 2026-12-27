import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getEvents,
  getMyStats,
  getUniverses,
  redeemCode,
  updateMe,
} from "../../api/helper";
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
  mainSx,
  statNumberSx,
  eggSx,
} from "../aiCSS/account";
import {
  Alert,
  Box,
  Button,
  TextField,
  ToggleButtonGroup,
  ToggleButton,
  Snackbar,
} from "@mui/material";
import darkTheme from "../theme";
import { Link } from "react-router";
import PasswordForm from "../components/PasswordForm";
import { getGodColor } from "../utils";

const messages = [
  "Tic Tacs (The mints)",
  "Bomb - ISA (Song)",
  "Game - Wild Boyz & R3x0R (Song)",
  "Let The Love Go On - Me & My (DJ MAGIX Remix) (Song)",
  "Slay the Spire II (Game)",
];

const AccountPage = () => {
  const authContext = useContext(AuthContext);
  const { god, canWrite, logout } = authContext;

  const watchlistContext = useContext(WatchlistContext);
  const [editingBio, setEditingBio] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);
  const [view, setView] = useState(
    localStorage.getItem("defaultView") || "detailed",
  );
  const [bio, setBio] = useState(god.bio);
  const [code, setCode] = useState("");

  const [eggOpen, setEggOpen] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);

  const { data: universes = [] } = useQuery({
    queryKey: ["universes", { godId: god._id }],
    queryFn: () => getUniverses({ godId: god._id }),
  });

  const { data: events = [] } = useQuery({
    queryKey: ["events", { godId: god._id }],
    queryFn: () => getEvents({ godId: god._id }),
  });

  const { data: stats } = useQuery({
    queryKey: ["myStats"],
    queryFn: () => getMyStats(),
  });
  const comments = stats ? stats.comments : 0;
  const watching = watchlistContext.watchlist.length;
  let galaxies = 0,
    systems = 0;
  for (let i in universes) {
    galaxies += universes[i].galaxyCount;
    systems += universes[i].systemCount;
  }

  const queryClient = useQueryClient();

  const bioMutation = useMutation({
    mutationFn: updateMe,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["me"] });
      queryClient.invalidateQueries({ queryKey: ["god", god._id] });
      setEditingBio(false);
    },
  });

  const redeemMutation = useMutation({
    mutationFn: redeemCode,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["me"] });
    },
  });

  return (
    <>
      <Box sx={pageSx}>
        <Box sx={cardSx}>
          {god.image ? (
            <Box>
              <Box
                component="img"
                src={god.image}
                sx={avatarSx(darkTheme.palette.rank[god.rank])}
              ></Box>
            </Box>
          ) : (
            <Box sx={avatarSx(darkTheme.palette.rank[god.rank])}>
              {god.name[0]}
            </Box>
          )}
          <Box sx={rankSx}>
            God rank {god.rank}{" "}
            {god.honoraryCouncil ? "(Honorary Council)" : ""}
          </Box>
          <Box sx={godNameSx(getGodColor(god.rank, god.honoraryCouncil))}>
            {god.name}
          </Box>
          <Box sx={ownerSx}>{god.fullTitle}</Box>
          {editingBio ? (
            <>
              <TextField
                multiline
                minRows={4}
                fullWidth
                value={bio}
                onChange={(e) => setBio(e.target.value)}
              ></TextField>
              <Button onClick={() => bioMutation.mutate({ bio: bio })}>
                Save
              </Button>
              <Button onClick={() => setEditingBio(false)}>Cancel</Button>
            </>
          ) : (
            <>
              <Box sx={bioSx}>
                {god.bio ? god.bio : "I haven't written one for this one yet."}
              </Box>
              <Button onClick={() => setEditingBio(true)}>Edit bio</Button>
            </>
          )}
          <Button onClick={logout}>Log out</Button>
          <Button
            onClick={() => {
              setEggOpen(true);
              console.log("Sanity Stabilizer: " + messages[messageIndex]);
            }}
            disableRipple
            sx={eggSx}
          ></Button>
          <Snackbar
            open={eggOpen}
            autoHideDuration={4000}
            message={"Sanity Stabilizer: " + messages[messageIndex]}
            onClose={() => {
              setEggOpen(false);
              if (messageIndex === messages.length - 1) setMessageIndex(0);
              else setMessageIndex(messageIndex + 1);
            }}
          ></Snackbar>
        </Box>
        <Box sx={mainSx}>
          <Box sx={sectionSx}>
            <Box sx={headingSx}>Your stats!</Box>
            <Box sx={statGridSx}>
              <Box sx={statSx}>
                <Box sx={statNumberSx}>{universes.length}</Box>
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
                <Box sx={statNumberSx}>{events.length}</Box>
                <Box sx={statLabelSx}>Events</Box>
              </Box>
            </Box>
            <Box sx={linksSx}>
              <Button component={Link} to={"/account/universes"}>
                My universes
              </Button>
              <Button component={Link} to={"/watchlist"}>
                Watchlist
              </Button>
            </Box>
          </Box>
          <Box sx={sectionSx}>
            <Box sx={headingSx}>Account</Box>
            <Box sx={rowSx}>Username: {god.username}</Box>
            <Box sx={rowSx}>
              Password: *******
              <Button onClick={() => setChangingPassword(true)}>Change</Button>
            </Box>
            {changingPassword ? <PasswordForm></PasswordForm> : null}
          </Box>
          {canWrite ? null : (
            <Box sx={sectionSx}>
              <Box sx={headingSx}>Redeem a code</Box>
              <TextField
                label="Code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
              ></TextField>
              <Button onClick={() => redeemMutation.mutate(code)}>
                Redeem
              </Button>
              {redeemMutation.error ? (
                <Alert severity="error">{redeemMutation.error.message}</Alert>
              ) : null}
            </Box>
          )}
          <Box sx={sectionSx}>
            <Box sx={headingSx}>Settings</Box>
            <Box sx={rowSx}>
              Multiverse view:{" "}
              <ToggleButtonGroup
                value={view}
                exclusive
                onChange={(e, value) => {
                  if (value) {
                    setView(value);
                    localStorage.setItem("defaultView", value);
                  }
                }}
              >
                <ToggleButton value="detailed">Detailed</ToggleButton>
                <ToggleButton value="compact">Compact</ToggleButton>
              </ToggleButtonGroup>
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default AccountPage;
