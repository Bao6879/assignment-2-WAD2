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
  nestSx,
  sectionTitleSx,
  wideSx,
} from "../aiCSS/forms";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createCelestialObject,
  deleteCelestialObject,
  updateCelestialObject,
} from "../../api/helper";
import { refreshAll } from "../utils";
import AddOne from "./AddOne";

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

function newStar() {
  return {
    name: "Lmao",
    type: "G2V",
    mass: 100,
    age: 100,
    timeSelfRot: 100,
    planets: [],
    asteroids: [],
  };
}

function newPlanet() {
  return {
    name: "Lmongus",
    type: "Terrestrial",
    mass: 100,
    age: 100,
    avgDist: 100,
    timeSelfRot: 100,
    timeStarRot: 100,
    moons: [],
  };
}

function newMoon() {
  return {
    name: "Lol",
    mass: 100,
    age: 100,
    avgDist: 100,
    timeRot: 100,
  };
}

function newAsteroid() {
  return {
    name: "Lel",
    mass: 100,
    timeStarRot: 1,
  };
}

const ObjectForm = ({ system, onClose, galaxyId }) => {
  const [name, setName] = useState(system ? system.name : "");
  const [age, setAge] = useState(system ? system.age : 0);
  const [stars, setStars] = useState(system ? system.stars : [newStar()]);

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

  function changeStar(s, key, value) {
    let tmp = structuredClone(stars);
    tmp[s][key] = value;
    setStars(tmp);
  }

  function changePlanet(s, p, key, value) {
    let tmp = structuredClone(stars);
    tmp[s].planets[p][key] = value;
    setStars(tmp);
  }

  function changeMoon(s, p, m, k, value) {
    let tmp = structuredClone(stars);
    tmp[s].planets[p].moons[m][k] = value;
    setStars(tmp);
  }

  function changeAsteroid(s, a, key, value) {
    let tmp = structuredClone(stars);
    tmp[s].asteroids[a][key] = value;
    setStars(tmp);
  }

  async function handleDelete(e) {
    e.preventDefault();

    try {
      await deleteMutation.mutateAsync({ id: celestialObject._id });
      await refreshAll(queryClient, "active");
      onClose();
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
          {system ? "Edit star system" : "New star system"}
        </Typography>
        <Button type="button" onClick={onClose}>
          Cancel
        </Button>
      </Box>
      <Box sx={formBodySx}>
        <Box sx={fieldGridSx}>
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
          {stars.map((s, i) => (
            <Box sx={fieldGridSx}>
              <Typography sx={sectionTitleSx}>{s.name}</Typography>
              {stars.length === 0 ? null : (
                <Button type="button" onClick={() => null}>
                  Delete star
                </Button>
              )}
              <TextField
                sx={wideSx}
                autoFocus
                label="Name"
                value={s.name}
                error={fieldErrors["stars." + i + ".name"] !== undefined}
                helperText={fieldErrors["stars." + i + ".name"]}
                onChange={(e) => changeStar(s, "name", e.target.value)}
              ></TextField>
              <TextField
                sx={wideSx}
                label="Age (Years)"
                value={s.age}
                error={fieldErrors["stars." + i + ".age"] !== undefined}
                helperText={fieldErrors["stars." + i + ".age"]}
                onChange={(e) => changeStar(s, "age", e.target.value)}
              ></TextField>
              <TextField
                sx={wideSx}
                label="Mass (SM)"
                value={s.mass}
                error={fieldErrors["stars." + i + ".mass"] !== undefined}
                helperText={fieldErrors["stars." + i + ".mass"]}
                onChange={(e) => changeStar(s, "mass", e.target.value)}
              ></TextField>
              <TextField
                sx={wideSx}
                label="Self Rotation Time (days)"
                value={s.timeSelfRot}
                error={fieldErrors["stars." + i + ".timeSelfRot"] !== undefined}
                helperText={fieldErrors["stars." + i + ".timeSelfRot"]}
                onChange={(e) => changeStar(s, "timeSelfRot", e.target.value)}
              ></TextField>
              {s.planets.map((p, j) => (
                <Box sx={{ ...nestSx, ...fieldGridSx }}>
                  <TextField
                    sx={wideSx}
                    autoFocus
                    label="Name"
                    value={p.name}
                    error={
                      fieldErrors["stars." + i + "planets." + j + ".name"] !==
                      undefined
                    }
                    helperText={
                      fieldErrors["stars." + i + "planets." + j + ".name"]
                    }
                    onChange={(e) => changePlanet(s, p, "name", e.target.value)}
                  ></TextField>
                  <TextField
                    sx={wideSx}
                    label="Age (Years)"
                    value={p.age}
                    error={
                      fieldErrors["stars." + i + "planets." + j + ".age"] !==
                      undefined
                    }
                    helperText={
                      fieldErrors["stars." + i + "planets." + j + ".age"]
                    }
                    onChange={(e) => changePlanet(s, p, "age", e.target.value)}
                  ></TextField>
                  <TextField
                    sx={wideSx}
                    label="Mass"
                    value={p.mass}
                    error={
                      fieldErrors["stars." + i + "planets." + j + ".mass"] !==
                      undefined
                    }
                    helperText={
                      fieldErrors["stars." + i + "planets." + j + ".mass"]
                    }
                    onChange={(e) => changePlanet(s, p, "mass", e.target.value)}
                  ></TextField>
                  <TextField
                    sx={wideSx}
                    label="Distance to star (km)"
                    value={p.avgDist}
                    error={
                      fieldErrors[
                        "stars." + i + "planets." + j + ".avgDist"
                      ] !== undefined
                    }
                    helperText={
                      fieldErrors["stars." + i + "planets." + j + ".avgDist"]
                    }
                    onChange={(e) =>
                      changePlanet(s, p, "avgDist", e.target.value)
                    }
                  ></TextField>
                  <TextField
                    sx={wideSx}
                    label="Day length (hours)"
                    value={p.timeSelfRot}
                    error={
                      fieldErrors[
                        "stars." + i + "planets." + j + ".timeSelfRot"
                      ] !== undefined
                    }
                    helperText={
                      fieldErrors[
                        "stars." + i + "planets." + j + ".timeSelfRot"
                      ]
                    }
                    onChange={(e) =>
                      changePlanet(s, "timeSelfRot", e.target.value)
                    }
                  ></TextField>
                  <TextField
                    sx={wideSx}
                    label="Year length (days)"
                    value={p.timeStarRot}
                    error={
                      fieldErrors[
                        "stars." + i + "planets." + j + ".timeStarRot"
                      ] !== undefined
                    }
                    helperText={
                      fieldErrors[
                        "stars." + i + "planets." + j + ".timeStarRot"
                      ]
                    }
                    onChange={(e) =>
                      changePlanet(s, p, "timeStarRot", e.target.value)
                    }
                  ></TextField>
                  {p.moons.map((m, k) => (
                    <Box sx={{ ...nestSx, ...fieldGridSx }}>
                      <TextField
                        sx={wideSx}
                        autoFocus
                        label="Name"
                        value={m.name}
                        error={
                          fieldErrors[
                            "stars." +
                              i +
                              "planets." +
                              j +
                              "moons." +
                              k +
                              ".name"
                          ] !== undefined
                        }
                        helperText={
                          fieldErrors[
                            "stars." +
                              i +
                              "planets." +
                              j +
                              "moons." +
                              k +
                              ".name"
                          ]
                        }
                        onChange={(e) =>
                          changeMoon(s, p, m, "name", e.target.value)
                        }
                      ></TextField>
                      <TextField
                        sx={wideSx}
                        label="Age (Years)"
                        value={m.age}
                        error={
                          fieldErrors[
                            "stars." +
                              i +
                              "planets." +
                              j +
                              "moons." +
                              k +
                              ".age"
                          ] !== undefined
                        }
                        helperText={
                          fieldErrors[
                            "stars." +
                              i +
                              "planets." +
                              j +
                              "moons." +
                              k +
                              ".age"
                          ]
                        }
                        onChange={(e) =>
                          changeMoon(s, p, m, "age", e.target.value)
                        }
                      ></TextField>
                      <TextField
                        sx={wideSx}
                        label="Mass"
                        value={m.mass}
                        error={
                          fieldErrors[
                            "stars." +
                              i +
                              "planets." +
                              j +
                              "moons." +
                              k +
                              ".mass"
                          ] !== undefined
                        }
                        helperText={
                          fieldErrors[
                            "stars." +
                              i +
                              "planets." +
                              j +
                              "moons." +
                              k +
                              ".mass"
                          ]
                        }
                        onChange={(e) =>
                          changeMoon(s, p, m, "mass", e.target.value)
                        }
                      ></TextField>
                      <TextField
                        sx={wideSx}
                        label="Distance to planet (km)"
                        value={m.avgDist}
                        error={
                          fieldErrors[
                            "stars." +
                              i +
                              "planets." +
                              j +
                              "moons." +
                              k +
                              ".avgDist"
                          ] !== undefined
                        }
                        helperText={
                          fieldErrors[
                            "stars." +
                              i +
                              "planets." +
                              j +
                              "moons." +
                              k +
                              ".avgDist"
                          ]
                        }
                        onChange={(e) =>
                          changeMoon(s, p, m, "avgDist", e.target.value)
                        }
                      ></TextField>
                      <TextField
                        sx={wideSx}
                        label="Rotation time (day)"
                        value={m.timeRot}
                        error={
                          fieldErrors[
                            "stars." +
                              i +
                              "planets." +
                              j +
                              "moons." +
                              k +
                              ".timeRot"
                          ] !== undefined
                        }
                        helperText={
                          fieldErrors[
                            "stars." +
                              i +
                              "planets." +
                              j +
                              "moons." +
                              k +
                              ".timeRot"
                          ]
                        }
                        onChange={(e) =>
                          changeMoon(s, p, m, "timeRot", e.target.value)
                        }
                      ></TextField>
                    </Box>
                  ))}
                  <AddOne
                    label="Add a moon"
                    onAdd={() => addMoon(s, p)}
                  ></AddOne>
                </Box>
              ))}
              <AddOne label="Add a planet" onAdd={() => addPlanet(s)}></AddOne>
              {s.asteroids.map((a, j) => (
                <Box sx={{ ...nestSx, ...fieldGridSx }}>
                  <TextField
                    sx={wideSx}
                    autoFocus
                    label="Name"
                    value={a.name}
                    error={
                      fieldErrors["stars." + i + "asteroids." + a + ".name"] !==
                      undefined
                    }
                    helperText={
                      fieldErrors["stars." + i + "asteroids." + a + ".name"]
                    }
                    onChange={(e) =>
                      changeAsteroid(s, a, "name", e.target.value)
                    }
                  ></TextField>
                  <TextField
                    sx={wideSx}
                    label="Orbital Period (days)"
                    value={a.age}
                    error={
                      fieldErrors["stars." + i + "asteroids." + a + ".age"] !==
                      undefined
                    }
                    helperText={
                      fieldErrors["stars." + i + "asteroids." + a + ".age"]
                    }
                    onChange={(e) =>
                      changeAsteroid(s, a, "age", e.target.value)
                    }
                  ></TextField>
                  <TextField
                    sx={wideSx}
                    label="Mass"
                    value={a.mass}
                    error={
                      fieldErrors["stars." + i + "asteroids." + a + ".mass"] !==
                      undefined
                    }
                    helperText={
                      fieldErrors["stars." + i + "asteroids." + a + ".mass"]
                    }
                    onChange={(e) =>
                      changeAsteroid(s, a, "mass", e.target.value)
                    }
                  ></TextField>
                </Box>
              ))}
              <AddOne
                label="Add an asteroid"
                onAdd={() => addAsteroid(s)}
              ></AddOne>
            </Box>
          ))}
          <AddOne label="Add a star" onAdd={() => addStar()}></AddOne>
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
