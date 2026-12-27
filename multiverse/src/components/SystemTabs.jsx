import { useSearchParams } from "react-router";
import { Paper, Tabs, Tab, Box, Button } from "@mui/material";
import {
  groupSx,
  itemSx,
  listSx,
  nameSx,
  sideSx,
  subSx,
} from "../aiCSS/universeTab";
import { PLANET_COLOR, subLineSx } from "../aiCSS/systemPage";
import { formatScientific, setParam } from "../utils";
import { useState } from "react";
import EditToolbar from "./EditToolbar";
import StarSystemForm from "./StarSystemForm";

const SystemTabs = ({ stars, system }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [form, setForm] = useState(null);
  const tab = searchParams.get("tab") || "planets";

  let planetTotal = 0,
    asteroidTotal = 0;
  for (let s of stars) {
    planetTotal += s.planets.length;
    asteroidTotal += s.asteroids.length;
  }

  const planetLabel = "Planets (" + planetTotal + ")";
  const asteroidLabel = "Asteroids (" + asteroidTotal + ")";

  return (
    <Paper sx={{ mt: 3, maxWidth: 470 }}>
      {form ? (
        <StarSystemForm
          system={system}
          onClose={() => setForm(null)}
        ></StarSystemForm>
      ) : (
        <>
          <EditToolbar>
            <Button onClick={() => setForm("system")}>Edit star system</Button>
          </EditToolbar>
          <Tabs
            variant="fullWidth"
            value={tab}
            onChange={(e, clicked) =>
              setParam(searchParams, setSearchParams, "tab", clicked)
            }
          >
            <Tab value="planets" label={planetLabel} />
            <Tab value="asteroids" label={asteroidLabel} />
          </Tabs>

          <Box sx={listSx}>
            {tab === "planets" ? (
              planetTotal === 0 ? (
                <Box sx={groupSx}>No planets recorded</Box>
              ) : (
                stars.map((star) => (
                  <Box key={star._id}>
                    {star.planets.map((planet) => (
                      <Box sx={itemSx} key={planet._id}>
                        <Box sx={nameSx}>
                          <Box
                            component="span"
                            sx={{ color: PLANET_COLOR[planet.type] }}
                          >
                            .O {planet.name}
                          </Box>
                        </Box>
                        <Box sx={sideSx}>
                          {formatScientific(planet.avgDist / 149600000)} AU
                        </Box>
                        <Box sx={subSx}>
                          {planet.type}, 1 year: {planet.timeStarRot} days, 1
                          day: {planet.timeSelfRot} hours
                        </Box>
                        {planet.moons.map((moon) => (
                          <Box sx={subLineSx} key={moon._id}>
                            {moon.name}, {formatScientific(moon.avgDist)} km,{" "}
                            {moon.timeRot} d
                          </Box>
                        ))}
                      </Box>
                    ))}
                  </Box>
                ))
              )
            ) : asteroidTotal === 0 ? (
              <Box sx={groupSx}>No asteroids recorded</Box>
            ) : (
              stars.map((star) => (
                <Box key={star._id}>
                  {star.asteroids.map((asteroid) => (
                    <Box sx={itemSx} key={asteroid._id}>
                      <Box sx={nameSx}>{asteroid.name}</Box>
                      <Box sx={sideSx}>
                        {formatScientific(
                          Math.cbrt(
                            star.mass * (asteroid.timeStarRot / 365.25) ** 2,
                          ),
                        )}{" "}
                        AU
                      </Box>
                      <Box sx={subSx}>
                        orbit: {asteroid.timeStarRot} days, mass:{" "}
                        {formatScientific(asteroid.mass)} t
                      </Box>
                    </Box>
                  ))}
                </Box>
              ))
            )}
          </Box>
        </>
      )}
    </Paper>
  );
};

export default SystemTabs;
