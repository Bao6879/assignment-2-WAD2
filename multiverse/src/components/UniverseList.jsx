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
  const cards = [];
  for (let u of universes) {
    let number = 0;
    for (let i = 0; i < registry.length; i++)
      if (u._id === registry[i]._id) {
        number = i + 1;
        break;
      }
    cards.push(
      <UniverseCard
        {...u}
        key={u._id}
        view={view}
        number={number}
        showNotify={showNotify}
      />,
    );
  }
  return universes.length === 0 ? (
    <p>{emptyMessage}</p>
  ) : view === "compact" ? (
    <Box sx={gridSx}>{cards}</Box>
  ) : (
    <Box>{cards}</Box>
  );
};

export default UniverseList;
