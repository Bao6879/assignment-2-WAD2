import {
  Box,
  Button,
  TextField,
  Typography,
  MenuItem,
  Alert,
} from "@mui/material";
import { useState } from "react";
import {
  dangerSx,
  deleteButtonSx,
  fieldGridSx,
  formBodySx,
  formFootSx,
  formHeadSx,
  formSx,
  wideSx,
} from "../aiCSS/forms";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createGalaxy, deleteGalaxy, updateGalaxy } from "../../api/helper";
import { refreshAll } from "../utils";
import { useNavigate } from "react-router";

const STATUSES = ["Stable", "Forming", "Dying", "Dead"];
const TYPES = ["Spiral", "Elliptical", "Peculiar", "Extreme"];

const GalaxyForm = ({
  universe,
  onClose,
  galaxy,
  systemCount = 0,
  objectCount = 0,
}) => {
  const [name, setName] = useState(galaxy ? galaxy.name : "");
  const [age, setAge] = useState(galaxy ? galaxy.age : 0);
  const [status, setStatus] = useState(galaxy ? galaxy.status : "Forming");
  const [type, setType] = useState(galaxy ? galaxy.type : "Spiral");
  const [clusterName, setClusterName] = useState(
    galaxy ? galaxy.clusterName : "",
  );

  const [blackHoleName, setBlackHoleName] = useState(
    galaxy ? galaxy.centerBlackHole.name : "",
  );
  const [blackHoleMass, setBlackHoleMass] = useState(
    galaxy ? galaxy.centerBlackHole.mass : 0,
  );

  const [coordinates, setCoordinates] = useState(
    galaxy ? galaxy.coordinates : [0, 0, 0],
  );
  const [velocity, setVelocity] = useState(
    galaxy ? galaxy.velocity : [0, 0, 0],
  );

  const [fieldErrors, setFieldErrors] = useState({});
  const [message, setMessage] = useState("");
  const [confirming, setConfirming] = useState(false);

  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const createMutation = useMutation({
    mutationFn: createGalaxy,
  });
  const updateMutation = useMutation({
    mutationFn: (fields) => updateGalaxy(galaxy._id, fields),
  });
  const deleteMutation = useMutation({
    mutationFn: () => deleteGalaxy(galaxy._id),
  });

  async function handleDelete(e) {
    e.preventDefault();

    try {
      await deleteMutation.mutateAsync({ id: galaxy._id });
      await refreshAll(queryClient, "none");
      navigate("/universes/" + galaxy.universeId);
    } catch (error) {
      if (error.data && error.data.errors) setFieldErrors(error.data.errors);
      else setMessage(error.message);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setFieldErrors({});
    let tmpC = structuredClone(coordinates),
      tmpV = structuredClone(velocity);
    for (let i in tmpC) tmpC[i] = Number(tmpC[i]);
    for (let i in tmpV) tmpV[i] = Number(tmpV[i]);

    const fields = {
      universeId: universe._id,
      name: name,
      age: Number(age),
      type: type,
      status: status,
      clusterName: clusterName,
      centerBlackHole: {
        name: blackHoleName,
        mass: Number(blackHoleMass),
      },
      coordinates: tmpC,
      velocity: tmpV,
    };

    const errors = {};
    if (name.trim() === "") errors.name = "Required";
    if (clusterName.trim() === "") errors.clusterName = "Required";
    if (blackHoleName.trim() === "")
      errors["centerBlackHole.name"] = "Required";
    if (!(Number(age) > 0)) errors.age = "Must be a positive number";
    if (!(Number(blackHoleMass) > 0))
      errors["centerBlackHole.mass"] = "Must be a positive number";
    for (let i in tmpC)
      if (Number.isNaN(tmpC[i]) || String(coordinates[i]).trim() === "")
        errors["coordinates." + i] = "Must be number";
    for (let i in tmpV)
      if (Number.isNaN(tmpV[i]) || String(velocity[i]).trim() === "")
        errors["velocity." + i] = "Must be a number";
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    try {
      if (galaxy) {
        await updateMutation.mutateAsync(fields);
        await refreshAll(queryClient, "active");
        onClose();
      } else {
        const galaxy = await createMutation.mutateAsync(fields);
        await refreshAll(queryClient, "active");
        navigate("/galaxies/" + galaxy._id);
      }
    } catch (error) {
      if (error.data && error.data.errors) setFieldErrors(error.data.errors);
      else setMessage(error.message);
    }
  }

  const clusterNames = [];
  for (let i in universe.galaxySuperclusters)
    for (let j in universe.galaxySuperclusters[i].galaxyClusters)
      clusterNames.push({
        supercluster: universe.galaxySuperclusters[i].name,
        cluster: universe.galaxySuperclusters[i].galaxyClusters[j].name,
      });

  return (
    <Box
      sx={formSx}
      component="form"
      onSubmit={handleSubmit}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
      tabIndex={-1}
    >
      <Box sx={formHeadSx}>
        <Typography>{galaxy ? "Edit galaxy" : "New galaxy"}</Typography>
        <Button type="button" onClick={onClose}>
          Cancel
        </Button>
      </Box>
      <Box sx={formBodySx}>
        <Box sx={fieldGridSx}>
          <TextField
            sx={wideSx}
            autoFocus
            label="Name"
            value={name}
            error={fieldErrors.name !== undefined}
            helperText={fieldErrors.name}
            onChange={(e) => setName(e.target.value)}
          ></TextField>
          <TextField
            sx={wideSx}
            autoFocus
            label="Age"
            value={age}
            error={fieldErrors.age !== undefined}
            helperText={fieldErrors.age}
            onChange={(e) => setAge(e.target.value)}
          ></TextField>
          <TextField
            sx={wideSx}
            autoFocus
            label="Center Black Hole Name"
            value={blackHoleName}
            error={fieldErrors["centerBlackHole.name"] !== undefined}
            helperText={fieldErrors["centerBlackHole.name"]}
            onChange={(e) => setBlackHoleName(e.target.value)}
          ></TextField>
          <TextField
            sx={wideSx}
            autoFocus
            label="Center Black Hole Mass"
            value={blackHoleMass}
            error={fieldErrors["centerBlackHole.mass"] !== undefined}
            helperText={fieldErrors["centerBlackHole.mass"]}
            onChange={(e) => setBlackHoleMass(e.target.value)}
          ></TextField>
          <TextField
            select
            label="Status"
            value={status}
            error={fieldErrors.status !== undefined}
            helperText={fieldErrors.status}
            onChange={(e) => setStatus(e.target.value)}
          >
            {STATUSES.map((status) => (
              <MenuItem key={status} value={status}>
                {status}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            select
            label="Cluster Name"
            value={clusterName}
            error={fieldErrors.clusterName !== undefined}
            helperText={fieldErrors.clusterName}
            onChange={(e) => setClusterName(e.target.value)}
          >
            {clusterNames.map((k) => (
              <MenuItem key={k.cluster} value={k.cluster}>
                {k.supercluster} - {k.cluster}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            select
            label="Type"
            value={type}
            error={fieldErrors.type !== undefined}
            helperText={fieldErrors.type}
            onChange={(e) => setType(e.target.value)}
          >
            {TYPES.map((type) => (
              <MenuItem key={type} value={type}>
                {type}
              </MenuItem>
            ))}
          </TextField>
          {coordinates.map((k, i) => (
            <TextField
              key={i}
              label={["X", "Y", "Z"][i]}
              value={k}
              error={fieldErrors["coordinates." + i] !== undefined}
              helperText={fieldErrors["coordinates." + i]}
              onChange={(e) => {
                let tmp = structuredClone(coordinates);
                tmp[i] = e.target.value;
                setCoordinates(tmp);
              }}
            ></TextField>
          ))}
          {velocity.map((k, i) => (
            <TextField
              key={i}
              label={["X", "Y", "Z"][i]}
              value={k}
              error={fieldErrors["velocity." + i] !== undefined}
              helperText={fieldErrors["velocity." + i]}
              onChange={(e) => {
                let tmp = structuredClone(velocity);
                tmp[i] = e.target.value;
                setVelocity(tmp);
              }}
            ></TextField>
          ))}
        </Box>
        {galaxy ? (
          <Box sx={dangerSx}>
            {confirming ? (
              <>
                <Typography>
                  Delete {galaxy.name}? ALL {systemCount} systems, and{" "}
                  {objectCount} objects will be deleted PERMANENTLY!
                </Typography>
                <Button onClick={handleDelete} type="button">
                  Delete
                </Button>
                <Button onClick={() => setConfirming(false)} type="button">
                  Cancel
                </Button>
              </>
            ) : (
              <Button
                sx={deleteButtonSx}
                onClick={() => setConfirming(true)}
                type="button"
              >
                Delete galaxy
              </Button>
            )}
          </Box>
        ) : null}
      </Box>
      <Box sx={formFootSx}>
        {message !== "" ? <Alert severity="error">{message}</Alert> : null}
        <Button type="submit">{galaxy ? "Update" : "Create"}</Button>
      </Box>
    </Box>
  );
};

export default GalaxyForm;
