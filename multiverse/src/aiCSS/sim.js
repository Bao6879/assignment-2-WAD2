import { keyframes } from "@mui/material";

const spin = keyframes`to { transform: rotate(360deg); }`;

export const spinSx = (seconds) => ({
  animation: `${spin} ${seconds}s linear infinite`,
  "@media (prefers-reduced-motion: reduce)": { animation: "none" },
});

export const orbitSx = (radius, seconds) => ({
  position: "absolute",
  top: "50%",
  left: "50%",
  width: radius * 2 + "px",
  height: radius * 2 + "px",
  marginTop: -radius + "px",
  marginLeft: -radius + "px",
  borderRadius: "50%",
  ...spinSx(seconds),
});

export const bodySx = (size, colour) => ({
  position: "absolute",
  top: "50%",
  right: -size / 2 + "px",
  width: size + "px",
  height: size + "px",
  marginTop: -size / 2 + "px",
  borderRadius: "50%",
  backgroundColor: colour,
});
