import { Box, TextField } from "@mui/material";
import { useState } from "react";
import {
  fieldGridSx,
  formBodySx,
  formHeadSx,
  formSx,
  wideSx,
} from "../aiCSS/forms";

const UniverseForm = ({
  universe,
  onClose,
  galaxies = [],
  systemCount = 0,
  objectCount = 0,
}) => {
  const [name, setName] = useState(universe ? universe.name : "");
  const [status, setStatus] = useState(universe ? universe.status : "Stable");
  const [creationDate, setCreationDate] = useState(
    universe ? universe.creationDate : "",
  );
  const [physicalConstants, setPhysicalConstants] = useState(
    universe
      ? structuredClone(universe.physicalConstants)
      : [
          { name: "c", value: 299792458 },
          { name: "G", value: 6.6743e-11 },
          { name: "B", value: 1 },
          { name: "T", value: 1 },
          { name: "D", value: 1 },
          { name: "M", value: 1 },
        ],
  );
  const [superclusters, setSuperclusters] = useState(
    universe ? structuredClone(universe.superclusters) : [],
  );
  const [fieldErrors, setFieldErrors] = useState({});
  const [message, setMessage] = useState("");
  const [confirming, setConfirming] = useState(false);

  return (
    <Box
      sx={formSx}
      component="form"
      onSubmit={handleSubmit}
      onKeyDown={() => {}}
      tabIndex={-1}
    >
      <Box sx={formHeadSx}>Universe Form</Box>
      <Box sx={formBodySx}>
        <Box sx={fieldGridSx}>
          <TextField
            sx={wideSx}
            autoFocus
            label="Name"
            value={name}
          ></TextField>
        </Box>
      </Box>
    </Box>
  );
};

export default UniverseForm;
