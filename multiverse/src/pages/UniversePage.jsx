import { Box, Button, Paper, Typography } from "@mui/material";
import { getUniverse, getUniverses } from "../../api/helper";
import { useParams, Link } from "react-router";
import { useQuery } from "@tanstack/react-query";
import PageBackerAddon from "../components/PageBackerAddon";
import QueryWrapper from "../components/QueryWrapper";
import {
  bannerSx,
  CONST_UNIT,
  CONST_LABEL,
  factNumberSx,
  factsSx,
  factSx,
  linksSx,
  rulersSx,
  titleSx,
} from "../aiCSS/universePage";
import { chipsSx, chipSx, numSx, STATUS_COLOR } from "../aiCSS/universeCard";
import { formatScientific, getGodStyle } from "../utils";
import Ruler from "../components/Ruler";
import darkTheme from "../theme";
import UniverseTabs from "../components/UniverseTabs";
import WatchButton from "../components/WatchButton";
import CommentSection from "../components/CommentSection";
import UniverseSim from "../components/UniverseSim";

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
              if (registry[i]._id === id) {
                index = i + 1;
                entry = registry[i];
                break;
              }
            }
            if (!entry) return <p>Loading</p>;
            let god = {};
            if (entry.godData) {
              god = entry.godData;
            }
            return (
              <PageBackerAddon backTo="/" backLabel="Multiverse">
                <Box
                  sx={{
                    position: "fixed",
                    inset: 0,
                    zIndex: -1,
                    opacity: 0.6,
                    pointerEvents: "none",
                  }}
                >
                  <UniverseSim id={universe._id} />
                </Box>
                <Paper sx={bannerSx}>
                  <Box>
                    <Box sx={numSx}> Universe #{index}</Box>
                    <Typography sx={titleSx}>{entry.name}</Typography>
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
                        Created {formatScientific(universe.creationDate)} AC
                      </Box>
                    </Box>
                    <WatchButton universeId={id}></WatchButton>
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
                        to={`/civilizations?universeId=${universe._id}`}
                      >
                        Visit {entry.civilizationCount} civilizations!
                      </Button>
                      <Button
                        component={Link}
                        to={`/events?universeId=${universe._id}`}
                      >
                        See {entry.eventCount} events!
                      </Button>
                    </Box>
                  </Box>
                  <Box sx={rulersSx}>
                    {universe.physicalConstants.map((k) => {
                      const all = [];
                      for (let i in registry) {
                        for (let j in registry[i].physicalConstants) {
                          if (registry[i].physicalConstants[j].name === k.name)
                            all.push(registry[i].physicalConstants[j].value);
                        }
                      }
                      return (
                        <Ruler
                          key={k.name}
                          name={k.name}
                          label={CONST_LABEL[k.name]}
                          unit={CONST_UNIT[k.name]}
                          value={k.value}
                          all={all}
                          colour={darkTheme.palette.rank[god.rank]}
                        ></Ruler>
                      );
                    })}
                  </Box>
                </Paper>
                <UniverseTabs
                  universe={universe}
                  systemCount={entry.systemCount}
                ></UniverseTabs>
                <CommentSection
                  targetKind="universe"
                  targetId={id}
                ></CommentSection>
              </PageBackerAddon>
            );
          }}
        </QueryWrapper>
      )}
    </QueryWrapper>
  );
};

export default UniversePage;
