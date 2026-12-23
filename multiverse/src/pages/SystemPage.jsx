import { useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import {
  getStarSystem,
  getStarSystems,
  getGalaxy,
  getCivilizations,
  getEvents,
  getUniverse,
} from "../../api/helper";
import PageBackerAddon from "../components/PageBackerAddon";
import { Button, Paper, Typography } from "@mui/material";
import {
  bannerSx,
  factNumberSx,
  factSx,
  linksSx,
  titleSx,
} from "../aiCSS/universePage";
import { chipsSx, chipSx, numSx } from "../aiCSS/universeCard";
import { civHomeSx } from "../aiCSS/galaxyPage";
import { formatScientific, starColor } from "../utils";
import { fourFactsSx, singleColumnSx } from "../aiCSS/systemPage";
import SystemTabs from "../components/SystemTabs";

const SystemPage = () => {
  const { id } = useParams();

  const systemQuery = useQuery({
    queryKey: ["starSystems", id],
    queryFn: () => getStarSystem(id),
  });

  const systemsQuery = useQuery({
    queryKey: ["starSystems", {}],
    queryFn: () => getStarSystems(),
  });

  const galaxyQuery = useQuery({
    queryKey: ["galaxies", systemQuery.data ? systemQuery.data.galaxyId : ""],
    queryFn: () => getGalaxy(systemQuery.data.galaxyId),
    enabled: !!systemQuery.data,
  });

  const universeQuery = useQuery({
    queryKey: [
      "universes",
      galaxyQuery.data ? galaxyQuery.data.universeId : "",
    ],
    queryFn: () => getUniverse(galaxyQuery.data.universeId),
    enabled: !!galaxyQuery.data,
  });

  const civilizationsQuery = useQuery({
    queryKey: ["civilizations", { homeSystemId: id }],
    queryFn: () => getCivilizations({ homeSystemId: id }),
  });

  const eventsQuery = useQuery({
    queryKey: ["events", { starSystemId: id }],
    queryFn: () => getEvents({ starSystemId: id }),
  });

  const galaxy = galaxyQuery.data;
  const universe = universeQuery.data;
  const civilizations = civilizationsQuery.data ? civilizationsQuery.data : [];
  const events = eventsQuery.data ? eventsQuery.data : [];

  return (
    <QueryWrapper query={systemsQuery}>
      {(systems) => (
        <QueryWrapper query={systemQuery}>
          {(system) => {
            const galaxyName = galaxy ? galaxy.name : "Missing";
            const color =
              universe && universe.godData
                ? darkTheme.palette.rank[universe.godData.rank]
                : "#ffffff";
            const backTo = galaxy ? `/galaxies/${galaxy._id}` : "/";
            const backLabel = galaxy ? galaxy.name : "Multiverse";
            const civNames = [],
              planetCount = 0,
              moonCount = 0,
              asteroidCount = 0;
            for (const civ of civilizations) {
              civNames.push(civ.name);
            }
            for (let star of system.stars) {
              planetCount += star.planets.length;
              asteroidCount += star.asteroids.length;
              for (let planet of star.planets) {
                moonCount += planet.moons.length;
              }
            }

            return (
              <PageBackerAddon backTo={backTo} backLabel={backLabel}>
                <Paper sx={bannerSx}>
                  <Box>
                    <Box sx={numSx}>Star System in {galaxy.name}</Box>
                    <Typography sx={titleSx}>{system.name}</Typography>
                    <Box>
                      {civNames.length > 0 ? (
                        <Box component="span" sx={civHomeSx}>
                          {" "}
                          Home of {civNames.join(", ")}
                        </Box>
                      ) : (
                        "No civilization home here"
                      )}
                    </Box>
                    <Box sx={chipsSx}>
                      {system.stars.map((star) => (
                        <Box sx={chipSx}>
                          <Box
                            component="span"
                            sx={{ color: starColor(star.type) }}
                          >
                            .O. {star.name}, {star.type},{" "}
                            {formatScientific(star.mass)} SM
                          </Box>
                        </Box>
                      ))}
                    </Box>
                    <Box sx={fourFactsSx}>
                      <Box sx={factSx}>
                        <Box sx={factNumberSx}>{system.stars.length}</Box>
                        Stars
                      </Box>
                      <Box sx={factSx}>
                        <Box sx={factNumberSx}>{planetCount}</Box>
                        Planets
                      </Box>
                      <Box sx={factSx}>
                        <Box sx={factNumberSx}>{moonCount}</Box>
                        Moons
                      </Box>
                      <Box sx={factSx}>
                        <Box sx={factNumberSx}>{asteroidCount}</Box>
                        Asteroids
                      </Box>
                    </Box>
                    <Box sx={linksSx}>
                      {civilizations.size > 0 ? (
                        <Button
                          component={Link}
                          to={`/civilizations?homeSystemId=${system.id}`}
                        >
                          Civilizations here...
                        </Button>
                      ) : null}
                      {events.size > 0 ? (
                        <Button
                          component={Link}
                          to={`/events?homeSystemId=${system.id}`}
                        >
                          {" "}
                          Events here...
                        </Button>
                      ) : null}
                    </Box>
                  </Box>
                  <Box sx={singleColumnSx}></Box>
                </Paper>
                <SystemTabs stars={system.stars}></SystemTabs>
              </PageBackerAddon>
            );
          }}
        </QueryWrapper>
      )}
    </QueryWrapper>
  );
};

export default SystemPage;
