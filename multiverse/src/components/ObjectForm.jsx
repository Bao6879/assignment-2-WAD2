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
import {
  createCelestialObject,
  deleteCelestialObject,
  updateCelestialObject,
} from "../../api/helper";
import { refreshAll } from "../utils";

const TYPES = [
  "Nebula",
  "Black Hole",
  "Red Supergiant",
  "Supernova Remnant",
  "Planetary Nebula",
  "Magnetar",
  "White Dwarf",
  "Pulsar",
  "Neutron Star",
];

const ObjectForm = ({ celestialObject, onClose, galaxies }) => {
  const [name, setName] = useState(celestialObject ? celestialObject.name : "");
  const [age, setAge] = useState(celestialObject ? celestialObject.age : 0);
  const [mass, setMass] = useState(celestialObject ? celestialObject.mass : 0);
  const [type, setType] = useState(
    celestialObject ? celestialObject.type : "Nebula",
  );
  const [galaxyId, setGalaxyId] = useState(
    celestialObject ? celestialObject.galaxyId : "",
  );

  const [coordinates, setCoordinates] = useState(
    celestialObject ? celestialObject.coordinates : [0, 0, 0],
  );
  const [velocity, setVelocity] = useState(
    celestialObject ? celestialObject.velocity : [0, 0, 0],
  );

  const [fieldErrors, setFieldErrors] = useState({});
  const [message, setMessage] = useState("");
  const [confirming, setConfirming] = useState(false);

  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: createCelestialObject,
  });
  const updateMutation = useMutation({
    mutationFn: (fields) => updateCelestialObject(celestialObject._id, fields),
  });
  const deleteMutation = useMutation({
    mutationFn: () => deleteCelestialObject(celestialObject._id),
  });

  async function handleDelete(e) {
    e.preventDefault();

    try {
      await deleteMutation.mutateAsync({ id: celestialObject._id });
      await refreshAll(queryClient, "none");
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
      galaxyId: galaxyId,
      name: name,
      age: Number(age),
      type: type,
      mass: Number(mass),
      coordinates: tmpC,
      velocity: tmpV,
    };

    const errors = {};
    if (name.trim() === "") errors.name = "Required";
    if (galaxyId.trim() === "") errors.galaxyId = "Required";
    if (!(Number(age) > 0)) errors.age = "Must be a positive number";
    if (!(Number(mass) > 0)) errors.mass = "Must be a positive number";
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
      if (celestialObject) {
        await updateMutation.mutateAsync(fields);
        await refreshAll(queryClient, "active");
        onClose();
      } else {
        await createMutation.mutateAsync(fields);
        await refreshAll(queryClient, "active");
        onClose();
      }
    } catch (error) {
      if (error.data && error.data.errors) setFieldErrors(error.data.errors);
      else setMessage(error.message);
    }
  }

  const galaxyIds = [];
  for (let i in galaxies)
    galaxyIds.push({
      id: galaxies[i]._id,
      name: galaxies[i].name,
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
        <Typography>
          {celestialObject ? "Edit celestial object" : "New celestial object"}
        </Typography>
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
            label="Mass"
            value={mass}
            error={fieldErrors.mass !== undefined}
            helperText={fieldErrors.mass}
            onChange={(e) => setMass(e.target.value)}
          ></TextField>
          {celestialObject ? null : (
            <TextField
              select
              label="Galaxy"
              value={galaxyId}
              error={fieldErrors.galaxyId !== undefined}
              helperText={fieldErrors.galaxyId}
              onChange={(e) => setGalaxyId(e.target.value)}
            >
              {galaxyIds.map((k) => (
                <MenuItem key={k.id} value={k.id}>
                  {k.name}
                </MenuItem>
              ))}
            </TextField>
          )}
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
        {celestialObject ? (
          <Box sx={dangerSx}>
            {confirming ? (
              <>
                <Typography>Delete {celestialObject.name}?</Typography>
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
                Delete celestial object
              </Button>
            )}
          </Box>
        ) : null}
      </Box>
      <Box sx={formFootSx}>
        {message !== "" ? <Alert severity="error">{message}</Alert> : null}
        <Button type="submit">{celestialObject ? "Update" : "Create"}</Button>
      </Box>
    </Box>
  );
};

export default ObjectForm;
