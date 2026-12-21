import { setParam } from "../utils";
import { useNavigate, Link, useLocation, useSearchParams } from "react-router";
import { getUniverses } from "../../api/helper";
import QueryWrapper from "../components/QueryWrapper";
import { countSx, mainSx } from "../aiCSS/multiversePage";
import { Typography } from "@mui/material";
import UniverseList from "../components/UniverseList";

const MultiversePage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = {};
  if (searchParams.get("name")) filters.name = searchParams.get("name");
  if (searchParams.get("status")) filters.status = searchParams.get("status");
  if (searchParams.get("godId")) filters.status = searchParams.get("godId");

  const shownQuery = useQuery({
    queryKey: ["universes", filters],
    queryFn: () => getUniverses(filters),
  });

  const registryQuery = useQuery({
    queryKey: ["universes", {}],
    queryFn: () => getUniverses(),
  });

  <QueryWrapper query={registryQuery}>
    {(registry) => (
      <QueryWrapper query={shownQuery}>
        {(shown) => {
          const sorted = [...shown];
          if (searchParams.get("sort") === "old")
            sorted.sort((a, b) => a.creationDate - b.creationDate);
          if (searchParams.get("sort") === "new")
            sorted.sort((a, b) => b.creationDate - a.creationDate);
          if (searchParams.get("sort") === "nameA")
            sorted.sort((a, b) => a.name.localeCompare(b.name));
          if (searchParams.get("sort") === "nameD")
            sorted.sort((a, b) => b.name.localeCompare(a.name));
          if (searchParams.get("sort") === "eventA")
            sorted.sort((a, b) => a.eventCount - b.eventCount);
          if (searchParams.get("sort") === "eventD")
            sorted.sort((a, b) => b.eventCount - a.eventCount);

          return (
            <Box sx={{ mainSx }}>
              <Box>Filter panel</Box>
              <Typography sx={countSx}>
                {shown.length} universes found
              </Typography>
              <UniverseList
                universes={sorted}
                registry={registry}
                view={
                  searchParams.get("view") === "compact"
                    ? "compact"
                    : "detailed"
                }
                emptyMessage="No universes match"
              />
            </Box>
          );
        }}
      </QueryWrapper>
    )}
  </QueryWrapper>;
};
export default MultiversePage;
