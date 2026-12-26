import { Box } from "@mui/material";
import UniverseCard from "./UniverseCard";
import { gridSx } from "../aiCSS/universeCard";

const UniverseList = ({
  universes,
  registry,
  view,
  emptyMessage,
  showNotify,
}) => {
  return universes.length === 0 ? (
    <p>{emptyMessage}</p>
  ) : view === "compact" ? (
    <Box sx={gridSx}>
      {universes.map((u) => {
        let number = 0;
        for (let i = 0; i < registry.length; i++)
          if (u._id === registry[i]._id) {
            number = i + 1;
            break;
          }
        return (
          <UniverseCard
            {...u}
            view={view}
            number={number}
            showNotify={showNotify}
          />
        );
      })}
    </Box>
  ) : (
    <Box>
      {universes.map((u) => {
        let number = 0;
        for (let i = 0; i < registry.length; i++)
          if (u._id === registry[i]._id) {
            number = i + 1;
            break;
          }
        return (
          <UniverseCard
            {...u}
            view={view}
            number={number}
            showNotify={showNotify}
          />
        );
      })}
    </Box>
  );
};

export default UniverseList;
