import { Box, Button } from "@mui/material";
import { Link } from "react-router-dom";

const PageBackerAddon = ({ backTo, backLabel, children }) => (
  <Box sx={{ p: 3 }}>
    {backTo && (
      <Button component={Link} to={backTo}>
        Back to {backLabel}
      </Button>
    )}
    {children}
  </Box>
);
export default PageBackerAddon;
