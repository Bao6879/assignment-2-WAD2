import { useContext, useState } from "react";
import { useNavigate, Link, useLocation, useSearchParams } from "react-router";
import { AuthContext } from "../contexts/authContext";
import darkTheme from "../theme";
import { AppBar, Toolbar, Box, Typography, Button } from "@mui/material";
import {
  searchWrapSx,
  searchIconSx,
  searchInputSx,
  hbtnSx,
  badgeSx,
  toggleSx,
  toggleBtnSx,
} from "../aiCSS/multiversePage";
import SearchIcon from "@mui/icons-material/Search";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import { getGodColor, getView, setParam } from "../utils";

const Header = () => {
  const context = useContext(AuthContext);
  const [dotX, setDotX] = useState(0);
  const navigate = useNavigate();
  const pathname = useLocation().pathname;
  const [searchParams, setSearchParams] = useSearchParams();
  const [savedUrlName, setSavedUrlName] = useState(
    searchParams.get("name") ? searchParams.get("name") : "",
  );

  const urlName = searchParams.get("name") ? searchParams.get("name") : "";
  const [text, setText] = useState(urlName);
  const view = getView(searchParams);

  if (savedUrlName !== urlName) {
    setSavedUrlName(urlName);
    setText(urlName);
  }

  let count = 0;
  if (searchParams.get("status")) count++;
  if (searchParams.get("godId")) count++;
  if (searchParams.get("universeId")) count++;
  if (searchParams.get("interestTier")) count++;

  const links = [
    { label: "GODS", to: "/pantheon", prefixes: ["/pantheon", "/gods"] },
    {
      label: "MULTIVERSE",
      to: "/",
      prefixes: ["/universes", "/galaxies", "/systems"],
    },
    {
      label: "CIVILIZATIONS",
      to: "/civilizations",
      prefixes: ["/civilizations"],
    },
    { label: "EVENTS", to: "/events", prefixes: ["/events"] },
    { label: "WATCHLIST", to: "/watchlist", prefixes: ["/watchlist"] },
  ];

  const navItems = [];
  for (let i in links) {
    let on = false;
    if (links[i].to === pathname) on = true;
    for (let j in links[i].prefixes)
      if (pathname.startsWith(links[i].prefixes[j])) on = true;
    navItems.push(
      <Button
        key={links[i].to}
        component={Link}
        to={links[i].to}
        onMouseEnter={(e) => {
          setDotX(
            e.currentTarget.offsetLeft + e.currentTarget.offsetWidth / 2 - 3,
          );
        }}
        sx={{
          fontWeight: "bold",
          transition: "all 0.2s ease-in-out",
          color: on ? darkTheme.palette.accent : "#b9b9cc",
          "&:hover": {
            color: darkTheme.palette.accent,
          },
        }}
      >
        {links[i].label}
      </Button>,
    );
  }

  if (pathname === "/login" || pathname === "/signup") return null;

  return (
    <>
      <AppBar position="sticky" elevation={0}>
        <Toolbar
          sx={{
            justifyContent: "space-between",
            minHeight: 80,
            px: 4,
            gap: 3,
            flexWrap: "wrap",
            py: 1,
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 3,
              flexWrap: "wrap",
            }}
          >
            <Typography
              variant="h5"
              component={Link}
              to="/"
              sx={{
                color: "inherit",
                textDecoration: "none",
                fontWeight: "bold",
              }}
            >
              Multiverse
            </Typography>

            <Box
              component="nav"
              sx={{
                position: "relative",
                display: "flex",
                gap: "30px",
                flexGrow: 1,
                pb: 1.5,
                flexWrap: "wrap",
              }}
            >
              {navItems}
              <Box
                sx={{
                  position: "absolute",
                  left: 0,
                  bottom: 0,
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  transform: "translateX(" + dotX + "px)",
                  transition: "all 0.2s ease-in-out",
                  pointerEvents: "none",
                  backgroundColor: darkTheme.palette.accent,
                }}
              />
            </Box>
          </Box>

          {pathname === "/" ||
          pathname === "/events" ||
          pathname === "/civilizations" ? (
            <Box
              sx={{ display: "flex", alignItems: "center", gap: 2, flex: 1 }}
            >
              <Box sx={searchWrapSx}>
                <SearchIcon sx={searchIconSx} />
                <Box
                  component={"input"}
                  value={text}
                  sx={searchInputSx}
                  onChange={(e) => setText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter")
                      setParam(searchParams, setSearchParams, "name", text);
                  }}
                  placeholder="Search for stuff..."
                ></Box>
              </Box>
              <Button
                sx={hbtnSx(searchParams.get("filters") === "open")}
                onClick={() =>
                  setParam(
                    searchParams,
                    setSearchParams,
                    "filters",
                    searchParams.get("filters") === "open" ? "" : "open",
                  )
                }
              >
                <FilterAltIcon /> Filter
                {count > 0 && (
                  <Box component="span" sx={badgeSx}>
                    {count}
                  </Box>
                )}
              </Button>
              {pathname === "/" ? (
                <Box sx={toggleSx}>
                  <Button
                    onClick={() =>
                      setParam(
                        searchParams,
                        setSearchParams,
                        "view",
                        "detailed",
                      )
                    }
                    sx={toggleBtnSx(view !== "compact")}
                  >
                    Detailed
                  </Button>
                  <Button
                    onClick={() =>
                      setParam(searchParams, setSearchParams, "view", "compact")
                    }
                    sx={toggleBtnSx(view === "compact")}
                  >
                    Compact
                  </Button>
                </Box>
              ) : null}
            </Box>
          ) : null}

          <Box
            sx={{ display: "flex", alignItems: "center", gap: 2, ml: "auto" }}
          >
            {context.isAuthenticated ? (
              <>
                <Button
                  component={Link}
                  to="/account"
                  sx={{
                    color: getGodColor(
                      context.god.rank,
                      context.god.honoraryCouncil,
                    ),
                  }}
                >
                  {context.god.name}
                </Button>
                <Button
                  onClick={() => {
                    (navigate("/"), context.logout());
                  }}
                >
                  Log out
                </Button>
              </>
            ) : (
              <>
                <Button component={Link} to="/login">
                  Log in
                </Button>
              </>
            )}
          </Box>
        </Toolbar>
      </AppBar>
    </>
  );
};

export default Header;
