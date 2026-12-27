import {
  Box,
  Button,
  TextField,
  Typography,
  MenuItem,
  Alert,
  Chip,
} from "@mui/material";
import { useState } from "react";
import {
  chipRowSx,
  dangerSx,
  deleteButtonSx,
  fieldGridSx,
  formBodySx,
  formFootSx,
  formHeadSx,
  formSx,
  sectionTitleSx,
  superclusterSx,
  warningSx,
  wideSx,
} from "../aiCSS/forms";
import { CONST_LABEL } from "../aiCSS/universePage";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createUniverse,
  deleteUniverse,
  updateUniverse,
} from "../../api/helper";
import { refreshAll } from "../utils";
import { useNavigate } from "react-router";
import AddOne from "./AddOne";

const STATUSES = [
  "Stable",
  "Active Conflict",
  "Early Heat Death",
  "Late Heat Death",
  "In Heat Death",
  "Early Big Rip",
  "In Big Rip",
  "Late Big Rip",
  "Early Vacuum Decay",
  "In Vacuum Decay",
  "Late Vacuum Decay",
];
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
    universe ? structuredClone(universe.galaxySuperclusters) : [],
  );
  const [fieldErrors, setFieldErrors] = useState({});
  const [message, setMessage] = useState("");
  const [confirming, setConfirming] = useState(false);

  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const createMutation = useMutation({
    mutationFn: createUniverse,
  });
  const updateMutation = useMutation({
    mutationFn: (fields) => updateUniverse(universe._id, fields),
  });
  const deleteMutation = useMutation({
    mutationFn: () => deleteUniverse(universe._id),
  });

  function deleteSupercluster(i) {
    let tmp = structuredClone(superclusters);
    tmp.splice(i, 1);
    setSuperclusters(tmp);
  }

  function deleteCluster(i, j) {
    let tmp = structuredClone(superclusters);
    tmp[i].galaxyClusters.splice(j, 1);
    setSuperclusters(tmp);
  }

  function addSupercluster(name) {
    for (let i in superclusters) {
      if (superclusters[i].name === name) {
        setMessage("Supercluster already exists");
        return;
      }
    }
    let tmp = structuredClone(superclusters);
    tmp.push({ name: name, galaxyClusters: [] });
    setSuperclusters(tmp);
  }

  function addCluster(name, i) {
    for (let i in superclusters) {
      for (let j in superclusters[i].galaxyClusters) {
        if (superclusters[i].galaxyClusters[j].name === name) {
          setMessage("Cluster already exists");
          return;
        }
      }
    }

    let tmp = structuredClone(superclusters);
    tmp[i].galaxyClusters.push({ name: name });
    setSuperclusters(tmp);
  }

  async function handleDelete(e) {
    e.preventDefault();

    try {
      await deleteMutation.mutateAsync({ id: universe._id });
      await refreshAll(queryClient, "none");
      navigate("/");
    } catch (error) {
      if (error.data && error.data.errors) setFieldErrors(error.data.errors);
      else setMessage(error.message);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setFieldErrors({});
    let tmp = structuredClone(physicalConstants);
    for (let i in tmp) tmp[i].value = Number(tmp[i].value);

    const fields = {
      name: name,
      status: status,
      creationDate: Number(creationDate),
      physicalConstants: tmp,
      galaxySuperclusters: superclusters,
    };

    const errors = {};
    if (name.trim() === "") errors.name = "Required";
    if (!(Number(creationDate) > 0))
      errors.creationDate = "Must be a positive number";
    for (let i in tmp)
      if (!tmp[i].value > 0)
        errors["physicalConstants." + i + ".value"] =
          "Must be a positive number";
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    try {
      if (universe) {
        await updateMutation.mutateAsync(fields);
        await refreshAll(queryClient, "active");
        onClose();
      } else {
        const universe = await createMutation.mutateAsync(fields);
        await refreshAll(queryClient, "active");
        navigate("/universes/" + universe._id);
      }
    } catch (error) {
      if (error.data && error.data.errors) setFieldErrors(error.data.errors);
      else setMessage(error.message);
    }
  }

  const clusterNames = [];
  let galaxyDeleteCount = 0;
  for (let i in superclusters)
    for (let j in superclusters[i].galaxyClusters)
      clusterNames.push(superclusters[i].galaxyClusters[j].name);
  for (let i in galaxies)
    if (!clusterNames.includes(galaxies[i].clusterName)) galaxyDeleteCount++;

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
        <Typography>{universe ? "Edit universe" : "New universe"}</Typography>
        <Button type="button" onClick={onClose}>
          Cancel
        </Button>
      </Box>
      <Box sx={formBodySx}>
        <Box sx={fieldGridSx}>
          <Typography sx={warningSx}>
            {galaxyDeleteCount > 0
              ? "Saving will delete " +
                galaxyDeleteCount +
                " galaxies and their systems and objects"
              : ""}
          </Typography>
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
            label="Creation Date (AC)"
            value={creationDate}
            error={fieldErrors.creationDate !== undefined}
            helperText={fieldErrors.creationDate}
            onChange={(e) => setCreationDate(e.target.value)}
          ></TextField>
          {physicalConstants.map((k, i) => (
            <TextField
              key={k.name}
              label={CONST_LABEL[k.name]}
              value={k.value}
              error={
                fieldErrors["physicalConstants." + i + ".value"] !== undefined
              }
              helperText={fieldErrors["physicalConstants." + i + ".value"]}
              onChange={(e) => {
                let tmp = structuredClone(physicalConstants);
                tmp[i].value = e.target.value;
                setPhysicalConstants(tmp);
              }}
            ></TextField>
          ))}
          <Typography sx={sectionTitleSx}>Clusters</Typography>
          {superclusters.map((s, i) => (
            <Box sx={superclusterSx} key={i}>
              <Chip
                label={s.name}
                variant="outlined"
                onDelete={() => deleteSupercluster(i)}
              ></Chip>
              <Box sx={chipRowSx}>
                {s.galaxyClusters.map((c, j) => (
                  <Chip
                    label={c.name}
                    onDelete={() => deleteCluster(i, j)}
                    key={j}
                  ></Chip>
                ))}
                <AddOne
                  label="Add cluster"
                  onAdd={(name) => addCluster(name, i)}
                ></AddOne>
              </Box>
            </Box>
          ))}
          <AddOne
            label="Add supercluster"
            onAdd={(name) => addSupercluster(name)}
          ></AddOne>
        </Box>
        {universe ? (
          <Box sx={dangerSx}>
            {confirming ? (
              <>
                <Typography>
                  Delete {universe.name}? ALL {galaxies.length} galaxies,{" "}
                  {systemCount} systems, and {objectCount} objects will be
                  deleted PERMANENTLY!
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
                Delete universe
              </Button>
            )}
          </Box>
        ) : null}
      </Box>
      <Box sx={formFootSx}>
        {message !== "" ? <Alert severity="error">{message}</Alert> : null}
        <Button type="submit">{universe ? "Update" : "Create"}</Button>
      </Box>
    </Box>
  );
};

export default UniverseForm;
