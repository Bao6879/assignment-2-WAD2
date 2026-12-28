import { Box } from "@mui/material";
import { bodySx, orbitSx } from "../aiCSS/sim";
import { makeRandom } from "../utils";

const SystemSim = ({ system }) => {
  const rand = makeRandom(system._id);
  const starBoxes = [],
    planetBoxes = [],
    asteroidBoxes = [];

  function randomColor() {
    return "hsl(" + Math.floor(rand() * 360) + ", 75%, 70%)";
  }
  const starSeconds = 14;

  for (let i = 0; i < system.stars.length; i++) {
    const color = randomColor();
    starBoxes.push(
      <Box
        sx={{
          ...orbitSx(system.stars.length === 1 ? 0 : 24, starSeconds),
          animationDelay: "-" + (i * starSeconds) / system.stars.length + "s",
        }}
        key={i}
      >
        <Box
          sx={{ ...bodySx(30, color), boxShadow: "0 0 24px " + color }}
        ></Box>
      </Box>,
    );
    for (let j = 0; j < system.stars[i].planets.length; j++) {
      const moonBoxes = [];
      for (let k = 0; k < system.stars[i].planets[j].moons.length; k++) {
        const radius = 15 + 8 * k;
        const seconds = 4 + k * 3;
        const delay = rand() * seconds;
        moonBoxes.push(
          <Box
            sx={{
              ...orbitSx(radius, seconds),
              animationDelay: "-" + delay + "s",
            }}
            key={k}
          >
            <Box sx={bodySx(5, randomColor())}></Box>
          </Box>,
        );
      }

      const radius = 60 + 40 * planetBoxes.length;
      const seconds = 20 + planetBoxes.length * 12;
      const delay = rand() * seconds;
      planetBoxes.push(
        <Box
          sx={{
            ...orbitSx(radius, seconds),
            animationDelay: "-" + delay + "s",
          }}
          key={planetBoxes.length}
        >
          <Box sx={bodySx(16, randomColor())}>{moonBoxes}</Box>
        </Box>,
      );
    }
    for (let j = 0; j < system.stars[i].asteroids.length; j++) {
      const radius = 220 + 14 * asteroidBoxes.length;
      const seconds = 90 + asteroidBoxes.length * 15;
      const delay = rand() * seconds;
      asteroidBoxes.push(
        <Box
          sx={{
            ...orbitSx(radius, seconds),
            animationDelay: "-" + delay + "s",
          }}
          key={asteroidBoxes.length}
        >
          <Box sx={bodySx(5, randomColor())}></Box>
        </Box>,
      );
    }
  }
  return (
    <Box sx={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {starBoxes}
      {planetBoxes}
      {asteroidBoxes}
    </Box>
  );
};

export default SystemSim;
