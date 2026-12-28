import { useContext, useState } from "react";
import { Navigate, useLocation, Link } from "react-router";
import { AuthContext } from "../contexts/authContext";
import {
  Paper,
  Box,
  Alert,
  Typography,
  TextField,
  Button,
  Stack,
} from "@mui/material";
import darkTheme from "../theme";
import LoginSim from "../components/LoginSim";

const AuthPage = () => {
  const context = useContext(AuthContext);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [passwordAgain, setPasswordAgain] = useState("");
  const [name, setName] = useState("");
  const [fullTitle, setFullTitle] = useState("");
  const [secretCode, setSecretCode] = useState("");

  const [fieldErrors, setFieldErrors] = useState({});
  const [message, setMessage] = useState("");

  const signupMode = useLocation().pathname === "/signup";

  const rules = [
    { label: "8+ characters", test: (s) => s.length >= 8 },
    { label: "a number", test: (s) => /[0-9]/.test(s) },
    { label: "a lowercase character", test: (s) => /[a-z]/.test(s) },
    { label: "an uppercase character", test: (s) => /[A-Z]/.test(s) },
    {
      label: "a special character",
      test: (s) => /[!@#$%^&*()_+~`|}{:;?><,./-]/.test(s),
    },
  ];
  let pending;
  if (signupMode) pending = context.signupMutation.isPending;
  else pending = context.loginMutation.isPending;

  const ruleLines = [];
  for (let i in rules) {
    const ok = rules[i].test(password);
    ruleLines.push(
      <Typography key={i}>
        {ok ? "✓ " : "✗ "}
        {rules[i].label}
      </Typography>,
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    if (signupMode) {
      for (let i in rules) {
        if (!rules[i].test(password)) {
          setMessage("Password needs to be STRONGER!");
          return;
        }
      }
      if (password !== passwordAgain) {
        setMessage("Passwords do not match!");
        return;
      }
    }
    setFieldErrors({});
    try {
      if (signupMode) {
        await context.signupMutation.mutateAsync({
          username,
          password,
          name,
          fullTitle,
          secretCode,
        });
      } else {
        await context.loginMutation.mutateAsync({
          username,
          password,
        });
      }
    } catch (error) {
      if (error.data && error.data.errors) setFieldErrors(error.data.errors);
      else setMessage(error.message);
    }
  };

  let location = useLocation();

  const { from } = location.state
    ? { from: location.state.from.pathname }
    : { from: "/" };

  if (context.isAuthenticated === true) {
    return <Navigate to={from} />;
  }

  return (
    <Box
      sx={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
        px: "6vw",
      }}
    >
      <Typography
        component={Link}
        to="/"
        sx={{
          position: "absolute",
          top: 22,
          left: "6vw",
          fontSize: 13,
          color: "text.secondary",
          textDecoration: "none",
        }}
      >
        Back
      </Typography>
      <LoginSim></LoginSim>
      <Paper sx={{ p: 4, width: "100%", maxWidth: 420, borderRadius: "20px" }}>
        <Typography variant="h5" sx={{ marginBottom: "1rem" }}>
          {signupMode ? "Sign up" : "Log in"}
        </Typography>
        <Box component="form" onSubmit={handleSubmit}>
          <Stack spacing={2}>
            {signupMode ? (
              <>
                <TextField
                  label="Name"
                  value={name}
                  error={fieldErrors.name !== undefined}
                  helperText={fieldErrors.name}
                  onChange={(e) => {
                    setName(e.target.value);
                  }}
                />

                <TextField
                  label="Full Title"
                  value={fullTitle}
                  error={fieldErrors.fullTitle !== undefined}
                  helperText={fieldErrors.fullTitle}
                  onChange={(e) => {
                    setFullTitle(e.target.value);
                  }}
                />
              </>
            ) : null}
            <TextField
              label="Username"
              value={username}
              error={fieldErrors.username !== undefined}
              helperText={fieldErrors.username}
              onChange={(e) => {
                setUsername(e.target.value);
              }}
            />
            <TextField
              label="Password"
              type="password"
              value={password}
              error={fieldErrors.password !== undefined}
              helperText={fieldErrors.password}
              onChange={(e) => {
                setPassword(e.target.value);
              }}
            />
            {signupMode ? (
              <>
                {ruleLines}
                <TextField
                  label="Confirm password"
                  type="password"
                  value={passwordAgain}
                  onChange={(e) => {
                    setPasswordAgain(e.target.value);
                  }}
                />

                <TextField
                  label="Secret code?"
                  value={secretCode}
                  onChange={(e) => {
                    setSecretCode(e.target.value);
                  }}
                />
              </>
            ) : null}
            {message !== "" ? <Alert severity="error">{message}</Alert> : null}
            <Button
              type="submit"
              variant="contained"
              disabled={pending}
              sx={{ backgroundColor: darkTheme.palette.accent }}
            >
              {pending ? "Please wait..." : signupMode ? "Sign up" : "Log in"}
            </Button>
            {signupMode ? (
              <Typography sx={{ textAlign: "center" }}>
                Already a God? <Link to="/login">Log in</Link>
              </Typography>
            ) : (
              <Typography sx={{ textAlign: "center" }}>
                Not a God yet? <Link to="/signup">Sign up</Link>
              </Typography>
            )}
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default AuthPage;
