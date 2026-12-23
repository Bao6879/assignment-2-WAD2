import { Box } from "@mui/material";
import {
  getCivilizations,
  getGalaxies,
  getStarSystems,
  getUniverses,
} from "../../api/helper";
import QueryWrapper from "../components/QueryWrapper";
import {
  bigSx,
  bySx,
  CIV_STATUS_COLOR,
  midSx,
  rankSx,
  recordRowSx,
  rightSx,
  rowTitleSx,
  smallSx,
  thumbSx,
} from "../aiCSS/registry";
import { sigilHue } from "../utils";
import Sigil from "../components/Sigil";
import PageBackerAddon from "../components/PageBackerAddon";
import FilterChips from "../components/FilterChips";
import SplitLayout from "../components/SplitLayout";

const CivPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const id = searchParams.get("id");
  const tab = searchParams.get("tab") || "galaxies";

  const filters = {};
  if (searchParams.get("universeId"))
    filters.universeId = searchParams.get("universeId");
  if (searchParams.get("galaxyId"))
    filters.galaxyId = searchParams.get("galaxyId");
  if (searchParams.get("homeSystemId"))
    filters.homeSystemId = searchParams.get("homeSystemId");

  const shownQuery = useQuery({
    queryKey: ["civilizations", filters],
    queryFn: () => getCivilizations(filters),
  });

  const civilizationsQuery = useQuery({
    queryKey: ["civilizations", {}],
    queryFn: () => getCivilizations(),
  });

  const galaxiesQuery = useQuery({
    queryKey: ["galaxies", {}],
    queryFn: () => getGalaxies(),
  });

  const universesQuery = useQuery({
    queryKey: ["universes", {}],
    queryFn: () => getUniverses(),
  });

  const systemsQuery = useQuery({
    queryKey: ["starSystems", {}],
    queryFn: () => getStarSystems(),
  });

  const eventsQuery = useQuery({
    queryKey: ["events", {}],
    queryFn: () => getEvents(),
  });

  let civilizations = civilizationsQuery.data ? civilizationsQuery.data : [];
  const universes = universesQuery.data ? universesQuery.data : [];
  const starSystems = systemsQuery.data ? systemsQuery.data : [];
  const events = eventsQuery.data ? eventsQuery.data : [];
  const galaxies = galaxiesQuery.data ? galaxiesQuery.data : [];

  civilizations = [...civilizations].sort(
    (a, b) => b.kardashevLevel - a.kardashevLevel,
  );
  let systemById = {},
    galaxyById = {},
    universeById = {},
    civilizationById = {};
  for (let i of starSystems) systemById[i._id] = i;
  for (let i of galaxies) galaxyById[i._id] = i;
  for (let i of universes) universeById[i._id] = i;
  for (let i in civilizations)
    civilizationById[civilizations[i]._id] = {
      ...civilizations[i],
      rank: Integer(i) + 1,
    };

  const chips = [];
  if (filters.universeId)
    chips.push({
      key: filters.universeId,
      label:
        "Universe: " + universeById[filters.universeId]
          ? universeById[filters.universeId]
          : "missing",
    });
  if (filters.galaxyId)
    chips.push({
      key: filters.galaxyId,
      label:
        "Galaxy: " + galaxyById[filters.galaxyId]
          ? galaxyById[filters.galaxyId]
          : "missing",
    });
  if (filters.homeSystemId)
    chips.push({
      key: filters.homeSystemId,
      label:
        "Home System: " + systemById[filters.homeSystemId]
          ? systemById[filters.homeSystemId]
          : "missing",
    });

  let selected = civilizations[0];
  for (const i in civilizations)
    if (civilizations[i]._id === id) selected = civilizations[i];

  return (
    <QueryWrapper query={shownQuery}>
      {(shown) => {
        const rows = shown.map((civilization) => {
          <Box
            sx={recordRowSx(
              civilization._id === selected._id,
              sigilHue(civilization._id),
            )}
          >
            <Box sx={thumbSx(sigilHue(civilization._id))}>
              <Box sx={rankSx}># {civilizationById[civilization._id].rank}</Box>
              <Sigil civ={civilization} size={84}></Sigil>
            </Box>
            <Box sx={midSx}>
              <Box sx={rowTitleSx}>{civilization.name}</Box>
              <Box sx={bySx}>
                Home:{" "}
                {systemById[civilization.homeSystemId].name +
                  " " +
                  universeById[
                    galaxyById[systemById[civilization.homeSystemId]]
                  ].name}
              </Box>
              <Box
                sx={{ ...bySx, color: CIV_STATUS_COLOR[civilization.status] }}
              >
                {civilization.status}
              </Box>
            </Box>
            <Box sx={rightSx}>
              <Box sx={bigSx}>{civilization.kardashevLevel.toFixed(1)}</Box>
              <Box sx={smallSx}>Kardashev</Box>
            </Box>
          </Box>;
        });
        return (
          <PageBackerAddon>
            <Box sx={{ display: "flex", gap: 1, mb: 2 }}>
              <Box>Showing {shown.length} civilizations</Box>
              <FilterChips chips={chips}></FilterChips>
            </Box>
            <SplitLayout
              list={rows.length > 0 ? rows : "No civilizations matches"}
              record={null}
            ></SplitLayout>
          </PageBackerAddon>
        );
      }}
    </QueryWrapper>
  );
};

export default CivPage;
