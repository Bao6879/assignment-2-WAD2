import { Box } from "@mui/material";
import {
  getCivilizations,
  getGalaxies,
  getStarSystems,
  getUniverses,
  getEvents,
  getGods,
} from "../../api/helper";
import QueryWrapper from "../components/QueryWrapper";
import {
  bySx,
  midSx,
  recordRowSx,
  rightSx,
  rowTitleSx,
  smallSx,
  thumbSx,
  TIER_COLOR,
  tierSx,
} from "../aiCSS/registry";
import { sigilHue, setParam, formatScientific, romanTier } from "../utils";
import Sigil from "../components/Sigil";
import PageBackerAddon from "../components/PageBackerAddon";
import FilterChips from "../components/FilterChips";
import SplitLayout from "../components/SplitLayout";
import { useSearchParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import EventRecord from "../components/EventRecord";

const EventPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const id = searchParams.get("id");

  const filters = {};
  if (searchParams.get("universeId"))
    filters.universeId = searchParams.get("universeId");
  if (searchParams.get("galaxyId"))
    filters.galaxyId = searchParams.get("galaxyId");
  if (searchParams.get("starSystemId"))
    filters.starSystemId = searchParams.get("starSystemId");
  if (searchParams.get("civilizationId"))
    filters.civilizationId = searchParams.get("civilizationId");
  if (searchParams.get("godId")) filters.godId = searchParams.get("godId");

  const shownQuery = useQuery({
    queryKey: ["events", filters],
    queryFn: () => getEvents(filters),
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

  const godsQuery = useQuery({
    queryKey: ["gods", {}],
    queryFn: () => getGods(),
  });

  const civilizations = civilizationsQuery.data ? civilizationsQuery.data : [];
  const universes = universesQuery.data ? universesQuery.data : [];
  const starSystems = systemsQuery.data ? systemsQuery.data : [];
  const galaxies = galaxiesQuery.data ? galaxiesQuery.data : [];
  const gods = godsQuery.data ? godsQuery.data : [];

  let systemById = {},
    galaxyById = {},
    universeById = {},
    civilizationById = {},
    godById = {};
  for (let i of starSystems) systemById[i._id] = i;
  for (let i of galaxies) galaxyById[i._id] = i;
  for (let i of universes) universeById[i._id] = i;
  for (let i of civilizations) civilizationById[i._id] = i;
  for (let i of gods) godById[i._id] = i;

  const chips = [];
  if (filters.universeId)
    chips.push({
      key: "universeId",
      label:
        "Universe: " +
        (universeById[filters.universeId]
          ? universeById[filters.universeId].name
          : "missing"),
    });
  if (filters.galaxyId)
    chips.push({
      key: "galaxyId",
      label:
        "Galaxy: " +
        (galaxyById[filters.galaxyId]
          ? galaxyById[filters.galaxyId].name
          : "missing"),
    });
  if (filters.starSystemId)
    chips.push({
      key: "starSystemId",
      label:
        "Star System: " +
        (systemById[filters.starSystemId]
          ? systemById[filters.starSystemId].name
          : "missing"),
    });

  if (filters.civilizationId)
    chips.push({
      key: "civilizationId",
      label:
        "Civilization: " +
        (civilizationById[filters.civilizationId]
          ? civilizationById[filters.civilizationId].name
          : "missing"),
    });
  if (filters.godId)
    chips.push({
      key: "godId",
      label:
        "God: " +
        (godById[filters.godId] ? godById[filters.godId].name : "missing"),
    });

  function universeName(event) {
    const universe = universeById[event.universeId];
    return universe ? universe.name : "Missing";
  }

  return (
    <QueryWrapper query={shownQuery}>
      {(shown) => {
        shown = [...shown].sort(
          (a, b) =>
            universeName(a).localeCompare(universeName(b)) ||
            a.timestamp - b.timestamp,
        );
        let selected = shown[0];
        for (const i in shown) if (shown[i]._id === id) selected = shown[i];
        const rows = shown.map((event) => {
          const sigils = [];
          for (const entry of event.civilizationsInvolved) {
            const civ = civilizationById[entry.civilizationId];
            if (civ && sigils.length < 3)
              sigils.push(<Sigil key={civ._id} civ={civ} size={52} />);
          }

          return (
            <Box
              sx={recordRowSx(event._id === selected._id, 240)}
              key={event._id}
              onClick={() =>
                setParam(searchParams, setSearchParams, "id", event._id)
              }
            >
              <Box sx={thumbSx(sigilHue(240))}>
                {sigils.length === 0 ? (
                  <Box sx={smallSx}> No Civilizations</Box>
                ) : (
                  sigils
                )}
              </Box>
              <Box sx={midSx}>
                <Box sx={rowTitleSx}>{event.name}</Box>
                <Box sx={bySx}>
                  {" "}
                  {universeName(event) +
                    ", " +
                    formatScientific(event.timestamp)}{" "}
                  AC
                </Box>
              </Box>
              <Box sx={rightSx}>
                <Box sx={tierSx(TIER_COLOR[event.interestTier], 64)}>
                  {romanTier(event.interestTier)}
                </Box>
                <Box sx={smallSx}>Tier {romanTier(event.interestTier)}</Box>
              </Box>
            </Box>
          );
        });
        return (
          <PageBackerAddon>
            <Box sx={{ display: "flex", gap: 1, mb: 2 }}>
              <Box>Showing {shown.length} events</Box>
              <FilterChips chips={chips}></FilterChips>
            </Box>
            <SplitLayout
              list={rows.length > 0 ? rows : "No events matches"}
              record={
                selected ? (
                  <EventRecord
                    event={selected}
                    civilizationById={civilizationById}
                    systemById={systemById}
                    universeById={universeById}
                    godById={godById}
                  />
                ) : null
              }
            ></SplitLayout>
          </PageBackerAddon>
        );
      }}
    </QueryWrapper>
  );
};

export default EventPage;
