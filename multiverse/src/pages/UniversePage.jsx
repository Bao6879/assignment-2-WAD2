import { Box, Button, Paper, Typography } from "@mui/material";
import { getUniverse, getUniverses } from "../../api/helper";
import PageBackerAddon from "../components/PageBackerAddon";
import QueryWrapper from "../components/QueryWrapper";
import {
  bannerSx,
  factNumberSx,
  factsSx,
  factSx,
  linksSx,
  rulersSx,
} from "../aiCSS/universePage";
import { chipsSx, chipSx, numSx } from "../aiCSS/universeCard";
import { formatScientific, getGodStyle } from "../utils";

const UniversePage = () => {
  const { id } = useParams();

  const universeQuery = useQuery({
    queryKey: ["universes", id],
    queryFn: () => getUniverse(id),
  });

  const registryQuery = useQuery({
    queryKey: ["universes", {}],
    queryFn: () => getUniverses(),
  });

  return (
    <QueryWrapper query={registryQuery}>
      {(registry) => (
        <QueryWrapper query={universeQuery}>
          {(universe) => {
            let index = 0,
              entry;
            for (let i = 0; i < registry.length; i++) {
              if (registry[i].id === id) {
                index = i + 1;
                entry = registry[i];
                break;
              }
            }
            let god = {};
            if (entry.godData) {
              god = entry.godData;
            }
            return (
              <PageBackerAddon backTo="/" backLabel="Multiverse">
                <Paper sx={bannerSx}>
                  <Box>
                    <Box sx={numSx}>
                      <Typography variant="h1">{entry.name}</Typography>
                      {getGodStyle(
                        god.name,
                        god.fullTitle,
                        god.rank,
                        god.honoraryCouncil,
                      )}
                      <Box sx={chipsSx}>
                        <Box
                          sx={{
                            ...chipSx,
                            color: STATUS_COLOR[universe.status],
                            fontWeight: 700,
                            borderColor: STATUS_COLOR[universe.status] + "55",
                          }}
                        >
                          {universe.status}
                        </Box>
                        <Box sx={chipSx}>
                          Created {formatScientific(universe.creationDate)} A.C.
                        </Box>
                      </Box>
                      <Box sx={factsSx}>
                        <Box sx={factSx}>
                          <Box sx={factNumberSx}>{entry.galaxyCount}</Box>
                          Galaxies
                        </Box>
                        <Box sx={factSx}>
                          <Box sx={factNumberSx}>{entry.systemCount}</Box>
                          Systems
                        </Box>
                      </Box>
                      <Box sx={linksSx}>
                        <Button
                          component={Link}
                          to={`/civilizations?universeId=${universe.id}`}
                        >
                          Visit {entry.civilizationCount} civilizations!
                        </Button>
                        <Button
                          component={Link}
                          to={`/events?universeId=${universe.id}`}
                        >
                          See {entry.eventCount} events!
                        </Button>
                      </Box>
                    </Box>
                  </Box>
                  <Box sx={rulersSx}></Box>
                </Paper>
              </PageBackerAddon>
            );
          }}
        </QueryWrapper>
      )}
    </QueryWrapper>
  );
};

export default UniversePage;
