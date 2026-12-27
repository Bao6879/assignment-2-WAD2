import { Box, keyframes } from "@mui/material";
import { ambientSx } from "../aiCSS/ambient";

const drift = keyframes`
    from { background-position: 0% 50%; }
    to { background-position: 100% 50%; }
        `;
let stars = [];
for (let i = 0; i < 100; i++) {
  const x = Math.floor(Math.random() * 500);
  const y = Math.floor(Math.random() * 500);
  stars.push(
    "radial-gradient(1px 1px at " + x + "px " + y + "px, white, transparent)",
  );
}
stars = stars.join(", ");

const Background = () => {
  return (
    <Box
      sx={{ position: "fixed", inset: 0, zIndex: -1, pointerEvents: "none" }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage: "linear-gradient(135deg, #1a0b2e, #0b1d3a, #2a0f3d)",
          backgroundSize: "400% 400%",
          animation: `${drift} 50s steps(500) infinite alternate`,
        }}
      />
      <Box id="ambient" sx={ambientSx} />
      <Box
        sx={{
          position: "absolute",
          opacity: 0.4,
          inset: 0,
          backgroundImage: stars,
          backgroundSize: "500px 500px",
          willChange: "transform",
        }}
      />
    </Box>
  );
};

export default Background;
