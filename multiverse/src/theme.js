import { createTheme, alpha } from "@mui/material/styles";

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    rank: {
      1: "#FF0000",
      2: "#FF7F00",
      3: "#FFFF00",
      4: "#00FF00",
      5: "#4D9FFF",
      6: "#FF2E97",
      7: "#B56CFF",
      8: "#FFFFFF",
      9: "#00E5FF",
    },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: ({ theme }) => ({
          backgroundColor: alpha(theme.palette.background.paper, 0.55),
          backgroundImage: "none",
          backdropFilter: "blur(12px)",
        }),
      },
    },
  },
});

export default darkTheme;
