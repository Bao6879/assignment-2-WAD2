import { useContext } from "react";
import { useNavigate, Link, useLocation } from "react-router";
import { AuthContext } from "../contexts/authContext";
import darkTheme from "../theme";
import { AppBar, Toolbar, Box, Typography, Button } from "@mui/material";

const Header = () => {
  const context = useContext(AuthContext);
  const [dotX, setDotX] = useState(0);
  const navigate = useNavigate();
  const pathname = useLocation();

  const linksStyle = {
    color: "#b9b9cc",
    fontWeight: "bold",
    transition: "all 0.2s ease-in-out",
    onHover: {
      color: darkTheme.palette.accent,
    },
  };

  const links = [
    { label: "GODS", to: "/pantheon", prefixes: ["/pantheon", "/gods"] },
    {
      label: "MULTIVERSE",
      to: "/multiverse",
      prefixes: ["/universes", "/galaxies", "systems"],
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
    for (j in links[i].prefixes)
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
          sx={{ justifyContent: "space-between", minHeight: 80, px: 4, gap: 3 }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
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
              }}
            >
              {context.isAuthenticated ? (
                navItems
              ) : (
                <>
                  <Button color="inherit" component={Link} to="/login">
                    Login
                  </Button>
                  <Button color="inherit" component={Link} to="/signup">
                    Signup
                  </Button>
                </>
              )}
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
                }}
              />
            </Box>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            {context.isAuthenticated ? (
              <>
                <Button
                  component={Link}
                  to="/account"
                  sx={{
                    color: (theme) => theme.palette.rank[context.god.rank],
                  }}
                >
                  {context.god.name}
                </Button>
                <Button
                  onClick={() => {
                    (context.logout(), navigate("/"));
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
      <Toolbar />
    </>
  );
};

export default Header;
