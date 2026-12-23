import { Box, Paper } from "@mui/material";
import { panelSx, splitSx } from "../aiCSS/registry";
import { useSearchParams, useParams } from "react-router";

const SplitLayout = ({ list, record }) => {
  return (
    <Box sx={splitSx}>
      <Box>{list}</Box>
      <Paper sx={panelSx}>{record}</Paper>
    </Box>
  );
};

export default SplitLayout;
