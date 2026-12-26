import { Box, Paper } from "@mui/material";
import { panelSx, splitSx } from "../aiCSS/registry";

const SplitLayout = ({ list, record }) => {
  return (
    <Box sx={splitSx}>
      <Box>{list}</Box>
      {record ? <Paper sx={panelSx}>{record}</Paper> : null}
    </Box>
  );
};

export default SplitLayout;
