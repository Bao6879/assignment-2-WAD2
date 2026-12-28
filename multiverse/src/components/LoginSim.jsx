import { useState } from "react";
import { getGalaxies, getStarSystems, getUniverses } from "../../api/helper";
import { useQuery } from "@tanstack/react-query";
import GalaxySim from "./GalaxySim";
import SystemSim from "./SystemSim";
import UniverseSim from "./UniverseSim";
import { Box, Typography } from "@mui/material";

const LoginSim = () => {
  const [kindRoll] = useState(() => Math.random());
  const [pickRoll] = useState(() => Math.random());

  const kind = Math.floor(kindRoll * 3);
  let key, getter;
  if (kind === 0) {
    key = "universe";
    getter = getUniverses;
  } else if (kind === 1) {
    key = "galaxies";
    getter = getGalaxies;
  } else {
    key = "systems";
    getter = getStarSystems;
  }

  const { data } = useQuery({
    queryKey: [key, {}],
    queryFn: () => getter(),
  });

  if (!data || !data.length) return null;
  const item = data[Math.floor(pickRoll * data.length)];

  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        bottom: 0,
        left: "45%",
        right: 0,
        zIndex: -1,
        pointerEvents: "none",
      }}
    >
      {key === "universe" ? (
        <>
          <UniverseSim id={item._id} />
          <Typography
            sx={{
              position: "absolute",
              bottom: 24,
              right: 24,
              color: "text.secondary",
            }}
          >
            Universe: {item.name}
          </Typography>
        </>
      ) : key === "galaxies" ? (
        <>
          <GalaxySim id={item._id} />
          <Typography
            sx={{
              position: "absolute",
              bottom: 24,
              right: 24,
              color: "text.secondary",
            }}
          >
            Galaxy: {item.name}
          </Typography>
        </>
      ) : (
        <>
          <SystemSim system={item} />
          <Typography
            sx={{
              position: "absolute",
              bottom: 24,
              right: 24,
              color: "text.secondary",
            }}
          >
            Star System: {item.name}
          </Typography>
        </>
      )}
    </Box>
  );
};

export default LoginSim;
