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
import { sigilHue, setParam } from "../utils";
import Sigil from "../components/Sigil";
import PageBackerAddon from "../components/PageBackerAddon";
import FilterChips from "../components/FilterChips";
import SplitLayout from "../components/SplitLayout";
import { useSearchParams } from "react-router";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import CivRecord from "../components/CivilizationRecord";
import Loading from "../components/Loading";

const CivilizationPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const id = searchParams.get("id");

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
      rank: Number(i) + 1,
    };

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
  if (filters.homeSystemId)
    chips.push({
      key: "homeSystemId",
      label:
        "Home System: " +
        (systemById[filters.homeSystemId]
          ? systemById[filters.homeSystemId].name
          : "missing"),
    });
  const sortBy = [
    "Kardashev Level Ascending",
    "Kardashev Level Descending",
    "Population Ascending",
    "Population Descending",
    "Name Ascending",
    "Name Descending",
  ];

  function handleClear() {
    const next = new URLSearchParams(searchParams);
    next.delete("status");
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
          eventsQuery.isLoading
        )
          return <Loading></Loading>;
        const name = (searchParams.get("name") || "").toLowerCase();
        const status = (searchParams.get("status") || "").toLowerCase();
        const tmp = [];
        for (let i in shown)
          if (
            shown[i].name.toLowerCase().includes(name) &&
            (shown[i].status.toLowerCase() === status.toLowerCase() ||
              status === "")
          )
            tmp.push(shown[i]);
        shown = tmp;

        switch ((searchParams.get("sort") || "").toLowerCase()) {
          case "population ascending":
            shown = [...shown].sort((a, b) => a.population - b.population);
            break;
          case "population descending":
            shown = [...shown].sort((a, b) => b.population - a.population);
            break;
          case "name ascending":
            shown = [...shown].sort((a, b) => a.name.localeCompare(b.name));
            break;
          case "name descending":
            shown = [...shown].sort((a, b) => b.name.localeCompare(a.name));
            break;
          case "kardashev level ascending":
            shown = [...shown].sort(
              (a, b) => a.kardashevLevel - b.kardashevLevel,
            );
            break;
          case "kardashev level descending":
            shown = [...shown].sort(
              (a, b) => b.kardashevLevel - a.kardashevLevel,
            );
            break;
          default:
            shown = [...shown].sort(
              (a, b) => b.kardashevLevel - a.kardashevLevel,
            );
            break;
        }

        let selected = shown[0];
        for (const i in shown) if (shown[i]._id === id) selected = shown[i];
        const rows = shown.map((civilization) => {
          const system = systemById[civilization.homeSystemId];
          const galaxy = system ? galaxyById[system.galaxyId] : undefined;
          const universe = galaxy ? universeById[galaxy.universeId] : undefined;
          const homeText = universe
            ? system.name + " · " + universe.name
            : "Missing";

          return (
            <Box
              sx={recordRowSx(
                civilization._id === selected._id,
                sigilHue(civilization._id),
              )}
              key={civilization._id}
              onClick={() =>
                setParam(searchParams, setSearchParams, "id", civilization._id)
              }
            >
              <Box sx={thumbSx(sigilHue(civilization._id))}>
                <Box sx={rankSx}>
                  # {civilizationById[civilization._id]?.rank}
                </Box>
                <Sigil civ={civilization} size={84}></Sigil>
              </Box>
              <Box sx={midSx}>
                <Box sx={rowTitleSx}>{civilization.name}</Box>
                <Box sx={bySx}>Home: {homeText}</Box>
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
            </Box>
          );
        });
        return (
          <PageBackerAddon>
            <Collapse in={searchParams.get("filters") === "open"}>
              <Paper sx={fpanelSx}>
                <Box sx={fLabelSx}>
                  Status
                  <Select
                    size="small"
                    sx={fSelectSx}
                    value={
                      searchParams.get("status")
                        ? searchParams.get("status")
                        : ""
                    }
                    onChange={(e) =>
                      setParam(
                        searchParams,
                        setSearchParams,
                        "status",
                        e.target.value,
                      )
                    }
                  >
                    <MenuItem value="">Any Status</MenuItem>
                    {Object.keys(CIV_STATUS_COLOR).map((s) => (
                      <MenuItem key={s} value={s}>
                        {s}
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
              <Box>Showing {shown.length} civilizations</Box>
              <FilterChips chips={chips}></FilterChips>
            </Box>
            <SplitLayout
              list={
                rows.length > 0
                  ? rows
                  : "No civilizations? Loosen your filters dawg."
              }
              record={
                selected ? (
                  <CivRecord
                    civilization={selected}
                    civilizations={civilizations}
                    systemById={systemById}
                    galaxyById={galaxyById}
                    universeById={universeById}
                    events={events}
                  ></CivRecord>
                ) : null
              }
            ></SplitLayout>
          </PageBackerAddon>
        );
      }}
    </QueryWrapper>
  );
};

export default CivilizationPage;
