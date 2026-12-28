import { Box } from "@mui/material";
import { useEffect, useRef } from "react";
import { makeRandom } from "../utils";
import { spinSx } from "../aiCSS/sim";

const GalaxySim = ({ id }) => {
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    canvas.width = width;
    canvas.height = height;

    const fakeRandom = makeRandom(id);

    const centerX = width / 2;
    const centerY = height / 2;
    const maxRad = Math.min(width, height) * 0.48;
    const arms = 2 + Math.floor(fakeRandom() * 3);
    const twist = 3.5 + fakeRandom() * 2;

    for (let i = 0; i < 1500 + Math.floor(fakeRandom() * 1000); i++) {
      const t = fakeRandom();
      const arm = Math.floor(fakeRandom() * arms);
      const angle =
        arm * ((Math.PI * 2) / arms) + t * twist + (fakeRandom() - 0.5) * 0.6;
      const distance = t * maxRad + (fakeRandom() - 0.5) * maxRad * 0.12;

      const x = centerX + Math.cos(angle) * distance;
      const y = centerY + Math.sin(angle) * distance;
      const size = 0.5 + fakeRandom() * 1.8;
      const color = "hsl(" + Math.floor(fakeRandom() * 360) + ", 75%, 70%)";
      ctx.beginPath();
      ctx.fillStyle = color;
      ctx.arc(x, y, size, 0, 2 * Math.PI);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.fillStyle = "#000000";
    ctx.arc(centerX, centerY, maxRad * 0.06, 0, 2 * Math.PI);
    ctx.fill();
  }, [id]);
  const canvasRef = useRef(null);
  return (
    <Box
      sx={{
        display: "block",
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        ...spinSx(120),
      }}
      component="canvas"
      ref={canvasRef}
    ></Box>
  );
};

export default GalaxySim;
