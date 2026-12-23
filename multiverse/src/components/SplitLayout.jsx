import { Box, Paper } from "@mui/material";
import { splitSx } from "../aiCSS/registry";
import { useSearchParams, useParams } from "react-router";

const SplitLayout = ({ list, record }) => {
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
  if (searchParams.get("starSystemId"))
    filters.starSystemId = searchParams.get("starSystemId");
  if (searchParams.get("civilizationId"))
    filters.civilizationId = searchParams.get("civilizationId");
  if (searchParams.get("godId")) filters.godId = searchParams.get("godId");

  let selected = list[0];
  for (const i in list) if (list[i]._id === id) selected = list[i];
};

export default SplitLayout;
