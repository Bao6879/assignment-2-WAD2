import { getGodColor, getView, setParam } from "../utils";
import { useSearchParams } from "react-router";
import { getUniverses } from "../../api/helper";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import QueryWrapper from "../components/QueryWrapper";
import {
  clearSx,
  countSx,
  fLabelSx,
  fpanelSx,
  fSelectSx,
  mainSx,
} from "../aiCSS/multiversePage";
import {
  Collapse,
  MenuItem,
  Paper,
  Select,
  Typography,
  Box,
  Button,
} from "@mui/material";
import UniverseList from "../components/UniverseList";

const MultiversePage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = {};
  if (searchParams.get("name")) filters.name = searchParams.get("name");
  if (searchParams.get("status")) filters.status = searchParams.get("status");
  if (searchParams.get("godId")) filters.godId = searchParams.get("godId");

  const shownQuery = useQuery({
    queryKey: ["universes", filters],
    queryFn: () => getUniverses(filters),
    placeholderData: keepPreviousData,
  });

  const registryQuery = useQuery({
    queryKey: ["universes", {}],
    queryFn: () => getUniverses(),
  });

  function handleClear() {
    const next = new URLSearchParams(searchParams);
    next.delete("status");
    next.delete("godId");
    setSearchParams(next);
  }

  return (
    <QueryWrapper query={registryQuery}>
      {(registry) => (
        <QueryWrapper query={shownQuery}>
          {(shown) => {
            const statuses = [],
              gods = [],
              godIds = [],
              sortBy = [
                "Oldest first",
                "Newest first",
                "Name ascending",
                "Name descending",
                "Event count ascending",
                "Event count descending",
              ];
            for (let i = 0; i < registry.length; i++) {
              if (!statuses.includes(registry[i].status))
                statuses.push(registry[i].status);
              if (!godIds.includes(registry[i].godData._id)) {
                gods.push(registry[i].godData);
                godIds.push(registry[i].godData._id);
              }
            }

            gods.sort((a, b) => a.rank - b.rank);

            const sorted = [...shown];
            if (searchParams.get("sort") === "Oldest first")
              sorted.sort((a, b) => a.creationDate - b.creationDate);
            if (searchParams.get("sort") === "Newest first")
              sorted.sort((a, b) => b.creationDate - a.creationDate);
            if (searchParams.get("sort") === "Name ascending")
              sorted.sort((a, b) => a.name.localeCompare(b.name));
            if (searchParams.get("sort") === "Name descending")
              sorted.sort((a, b) => b.name.localeCompare(a.name));
            if (searchParams.get("sort") === "Event count ascending")
              sorted.sort((a, b) => a.eventCount - b.eventCount);
            if (searchParams.get("sort") === "Event count descending")
              sorted.sort((a, b) => b.eventCount - a.eventCount);

            return (
              <Box sx={mainSx}>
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
                        {statuses.map((s) => (
                          <MenuItem key={s} value={s}>
                            {s}
                          </MenuItem>
                        ))}
                      </Select>
                    </Box>
                    <Box sx={fLabelSx}>
                      Owner
                      <Select
                        size="small"
                        sx={fSelectSx}
                        value={
                          searchParams.get("godId")
                            ? searchParams.get("godId")
                            : ""
                        }
                        onChange={(e) =>
                          setParam(
                            searchParams,
                            setSearchParams,
                            "godId",
                            e.target.value,
                          )
                        }
                      >
                        <MenuItem value="">Any God</MenuItem>
                        {gods.map((data) => (
                          <MenuItem
                            key={data._id}
                            value={data._id}
                            sx={{
                              color: getGodColor(
                                data.rank,
                                data.honoraryCouncil,
                              ),
                            }}
                          >
                            {data.name} (rank {data.rank})
                          </MenuItem>
                        ))}
                      </Select>
                    </Box>
                    <Box sx={fLabelSx}>
                      Sort by{" "}
                      <Select
                        size="small"
                        sx={fSelectSx}
                        value={
                          searchParams.get("sort")
                            ? searchParams.get("sort")
                            : ""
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
                        <MenuItem value="">Default</MenuItem>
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
                <Typography sx={countSx}>
                  {shown.length} universe(s) matched out of {registry.length}{" "}
                  total
                </Typography>
                <UniverseList
                  universes={sorted}
                  registry={registry}
                  view={getView(searchParams)}
                  emptyMessage="No universes here. Loosen your constraints?"
                />
              </Box>
            );
          }}
        </QueryWrapper>
      )}
    </QueryWrapper>
  );
};
export default MultiversePage;
