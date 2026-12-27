import { Box, Button, Collapse, MenuItem, Paper, Select } from "@mui/material";
import {
  clearSx,
  fLabelSx,
  fpanelSx,
  fSelectSx,
} from "../aiCSS/multiversePage";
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
import { setParam, formatScientific, romanTier, getGodColor } from "../utils";
import Sigil from "../components/Sigil";
import PageBackerAddon from "../components/PageBackerAddon";
import FilterChips from "../components/FilterChips";
import SplitLayout from "../components/SplitLayout";
import { useSearchParams } from "react-router";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import EventRecord from "../components/EventRecord";
import Loading from "../components/Loading";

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
  if (searchParams.get("name")) filters.name = searchParams.get("name");
  if (searchParams.get("interestTier"))
    filters.interestTier = searchParams.get("interestTier");

  const shownQuery = useQuery({
    queryKey: ["events", filters],
    queryFn: () => getEvents(filters),
    placeholderData: keepPreviousData,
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
      sx: {
        color: godById[filters.godId]
          ? getGodColor(
              godById[filters.godId].rank,
              godById[filters.godId].honoraryCouncil,
            )
          : "#FFFFFF",
      },
      label:
        "God: " +
        (godById[filters.godId] ? godById[filters.godId].name : "missing"),
    });

  function universeName(event) {
    const universe = universeById[event.universeId];
    return universe ? universe.name : "Missing";
  }

  const sortBy = [
    "Default",
    "Tier Ascending",
    "Tier Descending",
    "Name Ascending",
    "Name Descending",
  ];

  function handleClear() {
    const next = new URLSearchParams(searchParams);
    next.delete("interestTier");
    next.delete("universeId");
    setSearchParams(next);
  }

  return (
    <QueryWrapper query={shownQuery}>
      {(shown) => {
        if (
          civilizationsQuery.isLoading ||
          galaxiesQuery.isLoading ||
          universesQuery.isLoading ||
          systemsQuery.isLoading ||
          godsQuery.isLoading
        )
          return <Loading></Loading>;
        switch ((searchParams.get("sort") || "").toLowerCase()) {
          case "tier ascending":
            shown = [...shown].sort((a, b) => a.interestTier - b.interestTier);
            break;
          case "tier descending":
            shown = [...shown].sort((a, b) => b.interestTier - a.interestTier);
            break;
          case "name ascending":
            shown = [...shown].sort((a, b) => a.name.localeCompare(b.name));
            break;
          case "name descending":
            shown = [...shown].sort((a, b) => b.name.localeCompare(a.name));
            break;
          default:
            shown = [...shown].sort(
              (a, b) =>
                universeName(a).localeCompare(universeName(b)) ||
                a.timestamp - b.timestamp,
            );
            break;
        }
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
              <Box sx={thumbSx(240)}>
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
            <Collapse in={searchParams.get("filters") === "open"}>
              <Paper sx={fpanelSx}>
                <Box sx={fLabelSx}>
                  Interest Tier
                  <Select
                    size="small"
                    sx={fSelectSx}
                    value={
                      searchParams.get("interestTier")
                        ? searchParams.get("interestTier")
                        : ""
                    }
                    onChange={(e) =>
                      setParam(
                        searchParams,
                        setSearchParams,
                        "interestTier",
                        e.target.value,
                      )
                    }
                  >
                    <MenuItem value="">Any Tier</MenuItem>
                    {[1, 2, 3, 4, 5, 6, 7].map((s) => (
                      <MenuItem key={s} value={s}>
                        {romanTier(s)}
                      </MenuItem>
                    ))}
                  </Select>
                </Box>
                <Box sx={fLabelSx}>
                  Universe
                  <Select
                    size="small"
                    sx={fSelectSx}
                    value={
                      searchParams.get("universeId")
                        ? searchParams.get("universeId")
                        : ""
                    }
                    onChange={(e) =>
                      setParam(
                        searchParams,
                        setSearchParams,
                        "universeId",
                        e.target.value,
                      )
                    }
                  >
                    <MenuItem value="">Any Universe</MenuItem>
                    {universes.map((universe) => (
                      <MenuItem key={universe._id} value={universe._id}>
                        {universe.name}
                      </MenuItem>
                    ))}
                  </Select>
                </Box>
                <Box sx={fLabelSx}>
                  Sort by
                  <Select
                    size="small"
                    sx={fSelectSx}
                    value={
                      searchParams.get("sort") ? searchParams.get("sort") : ""
                    }
                    onChange={(e) =>
                      setParam(
                        searchParams,
                        setSearchParams,
                        "sort",
                        e.target.value,
                      )
                    }
                  >
                    {sortBy.map((s) => (
                      <MenuItem key={s} value={s}>
                        {s}
                      </MenuItem>
                    ))}
                  </Select>
                </Box>
                <Button sx={clearSx} onClick={handleClear}>
                  Clear filters
                </Button>
              </Paper>
            </Collapse>
            <Box sx={{ display: "flex", gap: 1, mb: 2 }}>
              <Box>Showing {shown.length} events</Box>
              <FilterChips chips={chips}></FilterChips>
            </Box>
            <SplitLayout
              list={
                rows.length > 0 ? rows : "No events? Loosen your filters dawg."
              }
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
