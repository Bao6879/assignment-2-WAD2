import { useContext } from "react";
import { AuthContext } from "../contexts/authContext";
import { Box } from "@mui/material";
import { readOnlySx, toolbarSx } from "../aiCSS/forms";

const EditToolbar = ({ children }) => {
  const authContext = useContext(AuthContext);
  const canWrite = authContext.canWrite,
    isAuthenticated = authContext.isAuthenticated;
  return canWrite ? (
    <Box sx={toolbarSx}> {children} </Box>
  ) : isAuthenticated ? (
    <Box sx={readOnlySx}> You don't have the rights. </Box>
  ) : null;
};

export default EditToolbar;
