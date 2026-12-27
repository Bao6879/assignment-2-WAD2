import { useParams, Link } from "react-router";
import { useQuery } from "@tanstack/react-query";
import {
  getCelestialObjects,
  getCivilizations,
  getEvents,
  getGalaxies,
  getGalaxy,
  getStarSystems,
  getUniverse,
} from "../../api/helper";
import QueryWrapper from "../components/QueryWrapper";
import darkTheme from "../theme";
import PageBackerAddon from "../components/PageBackerAddon";
import { Box, Button, Paper, Typography } from "@mui/material";
import {
  bannerSx,
  factNumberSx,
  factSx,
  linksSx,
  rulersSx,
  titleSx,
} from "../aiCSS/universePage";
import { chipsSx, chipSx, numSx, STATUS_COLOR } from "../aiCSS/universeCard";
import {
  clusterSx,
  infoRowSx,
  infoValueSx,
  threeFactsSx,
} from "../aiCSS/galaxyPage";
import GalaxyTabs from "../components/GalaxyTabs";
import Ruler from "../components/Ruler";
import { formatScientific } from "../utils";
import GalaxySim from "../components/GalaxySim";

const GalaxyPage = () => {
  const { id } = useParams();

  const galaxyQuery = useQuery({
    queryKey: ["galaxies", id],
    queryFn: () => getGalaxy(id),
  });

  const galaxiesQuery = useQuery({
    queryKey: ["galaxies", {}],
    queryFn: () => getGalaxies(),
  });

  const universeQuery = useQuery({
    queryKey: [
      "universes",
      galaxyQuery.data ? galaxyQuery.data.universeId : "",
    ],
    queryFn: () => getUniverse(galaxyQuery.data.universeId),
    enabled: !!galaxyQuery.data,
  });

  const systemsQuery = useQuery({
    queryKey: ["starSystems", { galaxyId: id }],
    queryFn: () => getStarSystems({ galaxyId: id }),
  });

  const objectsQuery = useQuery({
    queryKey: ["celestialObjects", { galaxyId: id }],
    queryFn: () => getCelestialObjects({ galaxyId: id }),
  });

  const civilizationsQuery = useQuery({
    queryKey: ["civilizations", { galaxyId: id }],
    queryFn: () => getCivilizations({ galaxyId: id }),
  });

  const eventsQuery = useQuery({
    queryKey: ["events", { galaxyId: id }],
    queryFn: () => getEvents({ galaxyId: id }),
  });

  const universe = universeQuery.data;
  const starSystems = systemsQuery.data ? systemsQuery.data : [];
  const celestialObjects = objectsQuery.data ? objectsQuery.data : [];
  const civilizations = civilizationsQuery.data ? civilizationsQuery.data : [];
  const events = eventsQuery.data ? eventsQuery.data : [];

  return (
    <QueryWrapper query={galaxyQuery}>
      {(galaxy) => (
        <QueryWrapper query={galaxiesQuery}>
          {(galaxies) => {
            const universeName = universe
              ? universe.name
              : universeQuery.isLoading
                ? "Smt will go here"
                : "Missing";
            const color =
              universe && universe.godData
                ? darkTheme.palette.rank[universe.godData.rank]
                : "#ffffff";
            const backTo = universe ? `/universes/${universe._id}` : "/";
            const backLabel = universe ? universe.name : "Multiverse";

            const bhMasses = [],
              ages = [];
            for (let i in galaxies) {
              bhMasses.push(galaxies[i].centerBlackHole.mass);
              ages.push(galaxies[i].age);
            }

            return (
              <PageBackerAddon backTo={backTo} backLabel={backLabel}>
                <Paper sx={bannerSx}>
                  <Box>
                    <Box sx={numSx}>Galaxy in {universeName}</Box>
                    <Typography sx={titleSx}>{galaxy.name}</Typography>
                    <Box sx={clusterSx}>From: {galaxy.clusterName}</Box>
                    <Box sx={chipsSx}>
                      <Box
                        sx={{ ...chipSx, color: STATUS_COLOR[galaxy.status] }}
                      >
                        {galaxy.status}
                      </Box>
                      <Box sx={chipSx}>{galaxy.type}</Box>
                      <Box sx={chipSx}>
                        Center: {galaxy.centerBlackHole.name}
                      </Box>
                    </Box>
                    <Box sx={threeFactsSx}>
                      <Box sx={factSx}>
                        <Box sx={factNumberSx}>{starSystems.length}</Box>
                        Systems
                      </Box>
                      <Box sx={factSx}>
                        <Box sx={factNumberSx}>{celestialObjects.length}</Box>
                        Objects
                      </Box>
                      <Box sx={factSx}>
                        <Box sx={factNumberSx}>{civilizations.length}</Box>
                        Civs
                      </Box>
                    </Box>
                    <Box sx={linksSx}>
                      <Button
                        component={Link}
                        to={`/civilizations?galaxyId=${galaxy._id}`}
                      >
                        Civilizations...
                      </Button>
                      <Button
                        component={Link}
                        to={`/events?galaxyId=${galaxy._id}`}
                      >
                        Events...
                      </Button>
                    </Box>
                  </Box>
                  <Box>
                    <Box sx={rulersSx}>
                      <Ruler
                        name="Core mass"
                        label="black hole"
                        unit="M☉"
                        value={galaxy.centerBlackHole.mass}
                        all={bhMasses}
                        colour={color}
                      ></Ruler>
                      <Ruler
                        name="Age"
                        label="galaxy"
                        unit="years"
                        value={galaxy.age}
                        all={ages}
                        colour={color}
                      ></Ruler>
                    </Box>
                    <Box sx={infoRowSx}>
                      <Box sx={factSx}>
                        Position
                        <Box sx={infoValueSx}>
                          {galaxy.coordinates.join(", ")}
                        </Box>
                      </Box>
                      <Box sx={factSx}>
                        Speed
                        <Box sx={infoValueSx}>
                          {formatScientific(
                            Math.sqrt(
                              galaxy.velocity[0] ** 2 +
                                galaxy.velocity[1] ** 2 +
                                galaxy.velocity[2] ** 2,
                            ),
                          )}{" "}
                          km/s
                        </Box>
                      </Box>
                      <Box sx={factSx}>
                        Last updated
                        <Box sx={infoValueSx}>
                          {new Date(galaxy.lastUpdated).toLocaleDateString(
                            "en-IE",
                          )}
                        </Box>
                      </Box>
                    </Box>
                  </Box>
                </Paper>
                <Box
                  sx={{
                    position: "fixed",
                    top: "30%",
                    bottom: 0,
                    left: "40%",
                    right: 0,
                    zIndex: -1,
                    pointerEvents: "none",
                  }}
                >
                  <GalaxySim id={galaxy._id} />
                </Box>
                <GalaxyTabs
                  systems={starSystems}
                  objects={celestialObjects}
                  galaxy={galaxy}
                  universe={universe}
                  events={events}
                  civs={civilizations}
                ></GalaxyTabs>
              </PageBackerAddon>
            );
          }}
        </QueryWrapper>
      )}
    </QueryWrapper>
  );
};
export default GalaxyPage;
