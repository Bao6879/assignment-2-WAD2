import { Box } from "@mui/material";
import { useEffect, useRef } from "react";

const UniverseSim = ({ id }) => {
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    canvas.width = width;
    canvas.height = height;

    let seed = 1;
    function fakeRandom() {
      seed = (seed * 98789) % 2147483647;
      return seed / 2147483647;
    }

    for (let i in id) {
      seed = (seed * 31 + id.charCodeAt(i)) % 2147483647;
      fakeRandom();
    }

    const centerX = width / 2;
    const centerY = height / 2;
    const maxRad = Math.min(width, height) * 0.45;

    for (let i = 0; i < 2000 + Math.floor(fakeRandom() * 3000); i++) {
      const angle = fakeRandom() * Math.PI * 2;
      const distance = fakeRandom() * fakeRandom() * maxRad * 7;
      const x = centerX + Math.cos(angle) * distance;
      const y = centerY + Math.sin(angle) * distance;
      const size = 0.5 + fakeRandom() * 1.8;
      const color = "hsl(" + Math.floor(fakeRandom() * 360) + ", 75%, 70%)";
      ctx.beginPath();
      ctx.fillStyle = color;
      ctx.arc(x, y, size, 0, 2 * Math.PI);
      ctx.fill();
    }
  }, [id]);
  const canvasRef = useRef(null);
  return (
    <Box
      sx={{ display: "block", width: "100%", height: "100%" }}
      component="canvas"
      ref={canvasRef}
    ></Box>
  );
};

export default UniverseSim;
