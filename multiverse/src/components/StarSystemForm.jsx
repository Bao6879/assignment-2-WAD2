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
  addButtonSx,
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
  createStarSystem,
  deleteStarSystem,
  updateStarSystem,
} from "../../api/helper";
import { refreshAll } from "../utils";
import { useNavigate } from "react-router";

const TYPES = [
  "Terrestrial",
  "Gas Giant",
  "Ice Giant",
  "Super-Earth",
  "Ocean",
  "Dwarf",
  "Lava",
  "Desert",
  "Frozen",
];

function newStar() {
  return {
    name: "",
    type: "G2V",
    mass: "",
    age: "",
    timeSelfRot: "",
    planets: [],
    asteroids: [],
  };
}

function newPlanet() {
  return {
    name: "",
    type: "Terrestrial",
    mass: "",
    age: "",
    avgDist: "",
    timeSelfRot: "",
    timeStarRot: "",
    moons: [],
  };
}

function newMoon() {
  return {
    name: "",
    mass: "",
    age: "",
    avgDist: "",
    timeRot: "",
  };
}

function newAsteroid() {
  return {
    name: "Lel",
    mass: "",
    timeStarRot: "",
  };
}

const StarSystemForm = ({ system, onClose, galaxyId }) => {
  const [name, setName] = useState(system ? system.name : "");
  const [stars, setStars] = useState(system ? system.stars : [newStar()]);

  const [coordinates, setCoordinates] = useState(
    system ? system.coordinates : [0, 0, 0],
  );
  const [velocity, setVelocity] = useState(
    system ? system.velocity : [0, 0, 0],
  );

  const [fieldErrors, setFieldErrors] = useState({});
  const [message, setMessage] = useState("");
  const [confirming, setConfirming] = useState(false);

  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const createMutation = useMutation({
    mutationFn: createStarSystem,
  });
  const updateMutation = useMutation({
    mutationFn: (fields) => updateStarSystem(system._id, fields),
  });
  const deleteMutation = useMutation({
    mutationFn: () => deleteStarSystem(system._id),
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

  function addStar() {
    let tmp = structuredClone(stars);
    tmp.push(newStar());
    setStars(tmp);
  }

  function addPlanet(s) {
    let tmp = structuredClone(stars);
    tmp[s].planets.push(newPlanet());
    setStars(tmp);
  }

  function addMoon(s, p) {
    let tmp = structuredClone(stars);
    tmp[s].planets[p].moons.push(newMoon());
    setStars(tmp);
  }

  function addAsteroid(s) {
    let tmp = structuredClone(stars);
    tmp[s].asteroids.push(newAsteroid());
    setStars(tmp);
  }

  function deleteStar(s) {
    let tmp = structuredClone(stars);
    tmp.splice(s, 1);
    setStars(tmp);
  }

  function deletePlanet(s, p) {
    let tmp = structuredClone(stars);
    tmp[s].planets.splice(p, 1);
    setStars(tmp);
  }

  function deleteMoon(s, p, k) {
    let tmp = structuredClone(stars);
    tmp[s].planets[p].moons.splice(k, 1);
    setStars(tmp);
  }

  function deleteAsteroid(s, a) {
    let tmp = structuredClone(stars);
    tmp[s].asteroids.splice(a, 1);
    setStars(tmp);
  }

  async function handleDelete(e) {
    e.preventDefault();

    try {
      await deleteMutation.mutateAsync({ id: system._id });
      await refreshAll(queryClient, "none");
      navigate("/galaxies/" + system.galaxyId);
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
      stars: stars,
      coordinates: tmpC,
      velocity: tmpV,
    };

    const errors = {};
    if (name.trim() === "") errors.name = "Required";

    for (let i in stars) {
      if (stars[i].name.trim() === "")
        errors["stars." + i + ".name"] = "Required";
      if (Number(stars[i].mass) <= 0)
        errors["stars." + i + ".mass"] = "Must be a positive number";
      if (Number(stars[i].age) <= 0)
        errors["stars." + i + ".age"] = "Must be a positive number";
      if (Number(stars[i].timeSelfRot) <= 0)
        errors["stars." + i + ".timeSelfRot"] = "Must be a positive number";
      for (let j in stars[i].asteroids) {
        if (stars[i].asteroids[j].name.trim() === "")
          errors["stars." + i + ".asteroids." + j + ".name"] = "Required";
        if (Number(stars[i].asteroids[j].mass) <= 0)
          errors["stars." + i + ".asteroids." + j + ".mass"] =
            "Must be a positive number";
        if (Number(stars[i].asteroids[j].timeStarRot) <= 0)
          errors["stars." + i + ".asteroids." + j + ".timeStarRot"] =
            "Must be a positive number";
      }
      for (let j in stars[i].planets) {
        if (stars[i].planets[j].name.trim() === "")
          errors["stars." + i + ".planets." + j + ".name"] = "Required";
        if (Number(stars[i].planets[j].mass) <= 0)
          errors["stars." + i + ".planets." + j + ".mass"] =
            "Must be a positive number";
        if (Number(stars[i].planets[j].age) <= 0)
          errors["stars." + i + ".planets." + j + ".age"] =
            "Must be a positive number";
        if (Number(stars[i].planets[j].avgDist) <= 0)
          errors["stars." + i + ".planets." + j + ".avgDist"] =
            "Must be a positive number";
        if (Number(stars[i].planets[j].timeSelfRot) <= 0)
          errors["stars." + i + ".planets." + j + ".timeSelfRot"] =
            "Must be a positive number";
        if (Number(stars[i].planets[j].timeStarRot) <= 0)
          errors["stars." + i + ".planets." + j + ".timeStarRot"] =
            "Must be a positive number";
        for (let k in stars[i].planets[j].moons) {
          if (stars[i].planets[j].moons[k].name.trim() === "")
            errors["stars." + i + ".planets." + j + ".moons." + k + ".name"] =
              "Required";
          if (Number(stars[i].planets[j].moons[k].mass) <= 0)
            errors["stars." + i + ".planets." + j + ".moons." + k + ".mass"] =
              "Must be a positive number";
          if (Number(stars[i].planets[j].moons[k].age) <= 0)
            errors["stars." + i + ".planets." + j + ".moons." + k + ".age"] =
              "Must be a positive number";
          if (Number(stars[i].planets[j].moons[k].timeRot) <= 0)
            errors[
              "stars." + i + ".planets." + j + ".moons." + k + ".timeRot"
            ] = "Must be a positive number";
          if (Number(stars[i].planets[j].moons[k].avgDist) <= 0)
            errors[
              "stars." + i + ".planets." + j + ".moons." + k + ".avgDist"
            ] = "Must be a positive number";
        }
      }
    }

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
      if (system) {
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
          <TextField
            autoFocus
            key={name}
            label={"System name"}
            value={name}
            error={fieldErrors.name !== undefined}
            helperText={fieldErrors.name}
            onChange={(e) => {
              setName(e.target.value);
            }}
          ></TextField>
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
            <Box sx={{ ...fieldGridSx, ...wideSx }} key={i}>
              <Typography sx={sectionTitleSx}>{s.name}</Typography>
              {stars.length === 1 ? null : (
                <Button type="button" onClick={() => deleteStar(i)}>
                  Delete star
                </Button>
              )}
              <TextField
                sx={wideSx}
                label="Name"
                value={s.name}
                error={fieldErrors["stars." + i + ".name"] !== undefined}
                helperText={fieldErrors["stars." + i + ".name"]}
                onChange={(e) => changeStar(i, "name", e.target.value)}
              ></TextField>
              <TextField
                sx={wideSx}
                label="Type"
                value={s.type}
                error={fieldErrors["stars." + i + ".type"] !== undefined}
                helperText={fieldErrors["stars." + i + ".type"]}
                onChange={(e) => changeStar(i, "type", e.target.value)}
              ></TextField>
              <TextField
                sx={wideSx}
                label="Age (Years)"
                value={s.age}
                error={fieldErrors["stars." + i + ".age"] !== undefined}
                helperText={fieldErrors["stars." + i + ".age"]}
                onChange={(e) => changeStar(i, "age", e.target.value)}
              ></TextField>
              <TextField
                sx={wideSx}
                label="Mass (SM)"
                value={s.mass}
                error={fieldErrors["stars." + i + ".mass"] !== undefined}
                helperText={fieldErrors["stars." + i + ".mass"]}
                onChange={(e) => changeStar(i, "mass", e.target.value)}
              ></TextField>
              <TextField
                sx={wideSx}
                label="Self Rotation Time (days)"
                value={s.timeSelfRot}
                error={fieldErrors["stars." + i + ".timeSelfRot"] !== undefined}
                helperText={fieldErrors["stars." + i + ".timeSelfRot"]}
                onChange={(e) => changeStar(i, "timeSelfRot", e.target.value)}
              ></TextField>
              {s.planets.map((p, j) => (
                <Box sx={{ ...nestSx, ...fieldGridSx, ...wideSx }} key={j}>
                  <Button type="button" onClick={() => deletePlanet(i, j)}>
                    Delete planet
                  </Button>
                  <TextField
                    sx={wideSx}
                    label="Name"
                    value={p.name}
                    error={
                      fieldErrors["stars." + i + ".planets." + j + ".name"] !==
                      undefined
                    }
                    helperText={
                      fieldErrors["stars." + i + ".planets." + j + ".name"]
                    }
                    onChange={(e) => changePlanet(i, j, "name", e.target.value)}
                  ></TextField>
                  <TextField
                    sx={wideSx}
                    label="Age (Years)"
                    value={p.age}
                    error={
                      fieldErrors["stars." + i + ".planets." + j + ".age"] !==
                      undefined
                    }
                    helperText={
                      fieldErrors["stars." + i + ".planets." + j + ".age"]
                    }
                    onChange={(e) => changePlanet(i, j, "age", e.target.value)}
                  ></TextField>
                  <TextField
                    select
                    label="Type"
                    value={p.type}
                    error={
                      fieldErrors["stars." + i + ".planets." + j + ".type"] !==
                      undefined
                    }
                    helperText={
                      fieldErrors["stars." + i + ".planets." + j + ".type"]
                    }
                    onChange={(e) => changePlanet(i, j, "type", e.target.value)}
                  >
                    {TYPES.map((type) => (
                      <MenuItem key={type} value={type}>
                        {type}
                      </MenuItem>
                    ))}
                  </TextField>
                  <TextField
                    sx={wideSx}
                    label="Mass"
                    value={p.mass}
                    error={
                      fieldErrors["stars." + i + ".planets." + j + ".mass"] !==
                      undefined
                    }
                    helperText={
                      fieldErrors["stars." + i + ".planets." + j + ".mass"]
                    }
                    onChange={(e) => changePlanet(i, j, "mass", e.target.value)}
                  ></TextField>
                  <TextField
                    sx={wideSx}
                    label="Distance to star (km)"
                    value={p.avgDist}
                    error={
                      fieldErrors[
                        "stars." + i + ".planets." + j + ".avgDist"
                      ] !== undefined
                    }
                    helperText={
                      fieldErrors["stars." + i + ".planets." + j + ".avgDist"]
                    }
                    onChange={(e) =>
                      changePlanet(i, j, "avgDist", e.target.value)
                    }
                  ></TextField>
                  <TextField
                    sx={wideSx}
                    label="Day length (hours)"
                    value={p.timeSelfRot}
                    error={
                      fieldErrors[
                        "stars." + i + ".planets." + j + ".timeSelfRot"
                      ] !== undefined
                    }
                    helperText={
                      fieldErrors[
                        "stars." + i + ".planets." + j + ".timeSelfRot"
                      ]
                    }
                    onChange={(e) =>
                      changePlanet(i, j, "timeSelfRot", e.target.value)
                    }
                  ></TextField>
                  <TextField
                    sx={wideSx}
                    label="Year length (days)"
                    value={p.timeStarRot}
                    error={
                      fieldErrors[
                        "stars." + i + ".planets." + j + ".timeStarRot"
                      ] !== undefined
                    }
                    helperText={
                      fieldErrors[
                        "stars." + i + ".planets." + j + ".timeStarRot"
                      ]
                    }
                    onChange={(e) =>
                      changePlanet(i, j, "timeStarRot", e.target.value)
                    }
                  ></TextField>
                  {p.moons.map((m, k) => (
                    <Box sx={{ ...nestSx, ...fieldGridSx, ...wideSx }} key={k}>
                      <Button type="button" onClick={() => deleteMoon(i, j, k)}>
                        Delete moon
                      </Button>
                      <TextField
                        sx={wideSx}
                        label="Name"
                        value={m.name}
                        error={
                          fieldErrors[
                            "stars." +
                              i +
                              ".planets." +
                              j +
                              ".moons." +
                              k +
                              ".name"
                          ] !== undefined
                        }
                        helperText={
                          fieldErrors[
                            "stars." +
                              i +
                              ".planets." +
                              j +
                              ".moons." +
                              k +
                              ".name"
                          ]
                        }
                        onChange={(e) =>
                          changeMoon(i, j, k, "name", e.target.value)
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
                              ".planets." +
                              j +
                              ".moons." +
                              k +
                              ".age"
                          ] !== undefined
                        }
                        helperText={
                          fieldErrors[
                            "stars." +
                              i +
                              ".planets." +
                              j +
                              ".moons." +
                              k +
                              ".age"
                          ]
                        }
                        onChange={(e) =>
                          changeMoon(i, j, k, "age", e.target.value)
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
                              ".planets." +
                              j +
                              ".moons." +
                              k +
                              ".mass"
                          ] !== undefined
                        }
                        helperText={
                          fieldErrors[
                            "stars." +
                              i +
                              ".planets." +
                              j +
                              ".moons." +
                              k +
                              ".mass"
                          ]
                        }
                        onChange={(e) =>
                          changeMoon(i, j, k, "mass", e.target.value)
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
                              ".planets." +
                              j +
                              ".moons." +
                              k +
                              ".avgDist"
                          ] !== undefined
                        }
                        helperText={
                          fieldErrors[
                            "stars." +
                              i +
                              ".planets." +
                              j +
                              ".moons." +
                              k +
                              ".avgDist"
                          ]
                        }
                        onChange={(e) =>
                          changeMoon(i, j, k, "avgDist", e.target.value)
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
                              ".planets." +
                              j +
                              ".moons." +
                              k +
                              ".timeRot"
                          ] !== undefined
                        }
                        helperText={
                          fieldErrors[
                            "stars." +
                              i +
                              ".planets." +
                              j +
                              ".moons." +
                              k +
                              ".timeRot"
                          ]
                        }
                        onChange={(e) =>
                          changeMoon(i, j, k, "timeRot", e.target.value)
                        }
                      ></TextField>
                    </Box>
                  ))}
                  <Button
                    type="button"
                    sx={addButtonSx}
                    onClick={() => addMoon(i, j)}
                  >
                    Add a moon
                  </Button>
                </Box>
              ))}
              <Button
                type="button"
                sx={addButtonSx}
                onClick={() => addPlanet(i)}
              >
                Add a planet
              </Button>
              {s.asteroids.map((a, j) => (
                <Box sx={{ ...nestSx, ...fieldGridSx, ...wideSx }} key={j}>
                  <Button type="button" onClick={() => deleteAsteroid(i, j)}>
                    Delete asteroid
                  </Button>
                  <TextField
                    sx={wideSx}
                    label="Name"
                    value={a.name}
                    error={
                      fieldErrors[
                        "stars." + i + ".asteroids." + j + ".name"
                      ] !== undefined
                    }
                    helperText={
                      fieldErrors["stars." + i + ".asteroids." + j + ".name"]
                    }
                    onChange={(e) =>
                      changeAsteroid(i, j, "name", e.target.value)
                    }
                  ></TextField>
                  <TextField
                    sx={wideSx}
                    label="Orbital Period (days)"
                    value={a.timeStarRot}
                    error={
                      fieldErrors[
                        "stars." + i + ".asteroids." + j + ".timeStarRot"
                      ] !== undefined
                    }
                    helperText={
                      fieldErrors[
                        "stars." + i + ".asteroids." + j + ".timeStarRot"
                      ]
                    }
                    onChange={(e) =>
                      changeAsteroid(i, j, "timeStarRot", e.target.value)
                    }
                  ></TextField>
                  <TextField
                    sx={wideSx}
                    label="Mass"
                    value={a.mass}
                    error={
                      fieldErrors[
                        "stars." + i + ".asteroids." + j + ".mass"
                      ] !== undefined
                    }
                    helperText={
                      fieldErrors["stars." + i + ".asteroids." + j + ".mass"]
                    }
                    onChange={(e) =>
                      changeAsteroid(i, j, "mass", e.target.value)
                    }
                  ></TextField>
                </Box>
              ))}
              <Button
                type="button"
                sx={addButtonSx}
                onClick={() => addAsteroid(i)}
              >
                Add an asteroid
              </Button>
            </Box>
          ))}
          <Button type="button" sx={addButtonSx} onClick={() => addStar()}>
            Add a star
          </Button>
        </Box>
        {system ? (
          <Box sx={dangerSx}>
            {confirming ? (
              <>
                <Typography>Delete {system.name}?</Typography>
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
                Delete star system
              </Button>
            )}
          </Box>
        ) : null}
      </Box>
      <Box sx={formFootSx}>
        {message !== "" ? <Alert severity="error">{message}</Alert> : null}
        <Button type="submit">{system ? "Update" : "Create"}</Button>
      </Box>
    </Box>
  );
};

export default StarSystemForm;
