import { Box, Button, Paper, Tab, Tabs } from "@mui/material";
import { getGalaxies, getCelestialObjects } from "../../api/helper";
import { useQuery } from "@tanstack/react-query";
import {
  groupSx,
  itemSx,
  listSx,
  nameSx,
  sideSx,
  subSx,
} from "../aiCSS/universeTab";
import QueryWrapper from "./QueryWrapper";
import { Link, useSearchParams } from "react-router";
import { STATUS_COLOR } from "../aiCSS/universeCard";
import { formatScientific, setParam } from "../utils";
import EditToolbar from "./EditToolbar";
import { useContext, useState } from "react";
import UniverseForm from "./UniverseForm";
import GalaxyForm from "./GalaxyForm";
import { AuthContext } from "../contexts/authContext";
import ObjectForm from "./ObjectForm";

const UniverseTabs = ({ universe, systemCount }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [form, setForm] = useState(null);
  const [editing, setEditing] = useState(null);

  const galaxiesQuery = useQuery({
    queryKey: ["galaxies", { universeId: universe._id }],
    queryFn: () => getGalaxies({ universeId: universe._id }),
  });

  const objectsQuery = useQuery({
    queryKey: ["celestialObjects", { universeId: universe._id }],
    queryFn: () => getCelestialObjects({ universeId: universe._id }),
  });

  const authContext = useContext(AuthContext);
  const tab = searchParams.get("tab") || "galaxies";
  const canWrite = authContext.canWrite;

  return (
    <QueryWrapper query={galaxiesQuery}>
      {(galaxies) => (
        <QueryWrapper query={objectsQuery}>
          {(objects) => {
            const galaxyLabel = "Galaxies (" + galaxies.length + ")";
            const objectLabel = "Objects (" + objects.length + ")";
            const groups = [],
              placed = [];
            for (let i in universe.galaxySuperclusters) {
              for (let gc of universe.galaxySuperclusters[i].galaxyClusters) {
                const members = [];
                for (let j in galaxies) {
                  if (galaxies[j].clusterName === gc.name) {
                    members.push(galaxies[j]);
                    placed.push(galaxies[j]._id);
                  }
                }
                if (members.length > 0)
                  groups.push({
                    title:
                      universe.galaxySuperclusters[i].name + " > " + gc.name,
                    members: members,
                  });
              }
            }
            let flag = false;
            for (let i in galaxies) {
              if (!placed.includes(galaxies[i]._id)) {
                if (!flag) {
                  groups.push({
                    title: "Unsorted",
                    members: [],
                  });
                  flag = true;
                }
                groups[groups.length - 1].members.push(galaxies[i]);
              }
            }
            return (
              <Paper sx={{ mt: 3, maxWidth: 470 }}>
                {form === "universe" ? (
                  <UniverseForm
                    universe={universe}
                    galaxies={galaxies}
                    onClose={() => setForm(null)}
                    systemCount={systemCount}
                    objectCount={objects.length}
                  ></UniverseForm>
                ) : form === "galaxy" ? (
                  <GalaxyForm
                    universe={universe}
                    onClose={() => setForm(null)}
                  ></GalaxyForm>
                ) : form === "object" ? (
                  <ObjectForm
                    celestialObject={editing}
                    galaxies={galaxies}
                    onClose={() => setForm(null)}
                  ></ObjectForm>
                ) : form !== null ? (
                  <Button onClick={() => setForm(null)}>Cancel</Button>
                ) : (
                  <>
                    <EditToolbar>
                      <Button onClick={() => setForm("universe")}>
                        Edit universe
                      </Button>
                      <Button onClick={() => setForm("galaxy")}>
                        Add galaxy
                      </Button>
                      <Button
                        onClick={() => {
                          setForm("object");
                          setEditing(null);
                        }}
                      >
                        Add object
                      </Button>
                    </EditToolbar>
                    <Tabs
                      variant="fullWidth"
                      value={tab}
                      onChange={(e, clicked) =>
                        setParam(searchParams, setSearchParams, "tab", clicked)
                      }
                    >
                      <Tab value="galaxies" label={galaxyLabel} />
                      <Tab value="objects" label={objectLabel} />
                    </Tabs>
                    <Box sx={listSx}>
                      {tab === "galaxies"
                        ? groups.map((g) => {
                            return (
                              <Box key={g.title}>
                                <Box sx={groupSx}>{g.title}</Box>
                                {g.members.map((galaxy) => (
                                  <Box
                                    component={Link}
                                    to={"/galaxies/" + galaxy._id}
                                    sx={itemSx}
                                    key={galaxy._id}
                                  >
                                    <Box sx={nameSx}>{galaxy.name}</Box>
                                    <Box
                                      sx={{
                                        ...sideSx,
                                        color: STATUS_COLOR[galaxy.status],
                                      }}
                                    >
                                      {" "}
                                      {galaxy.status}
                                    </Box>
                                    <Box sx={subSx}>
                                      {galaxy.type},{" "}
                                      {formatScientific(galaxy.age, 2)} years,
                                      core: {galaxy.centerBlackHole.name}
                                    </Box>
                                  </Box>
                                ))}
                              </Box>
                            );
                          })
                        : objects.map((object) => (
                            <Box
                              sx={{
                                ...itemSx,
                                cursor: canWrite ? "pointer" : "default",
                              }}
                              onClick={() => {
                                if (canWrite) {
                                  setEditing(object);
                                  setForm("object");
                                }
                              }}
                              key={object._id}
                            >
                              <Box sx={nameSx}>{object.name}</Box>
                              <Box sx={sideSx}>
                                {formatScientific(object.mass)} SM
                              </Box>
                              <Box sx={subSx}>
                                {object.type}, {formatScientific(object.age)}{" "}
                                years
                              </Box>
                            </Box>
                          ))}
                    </Box>
                  </>
                )}
              </Paper>
            );
          }}
        </QueryWrapper>
      )}
    </QueryWrapper>
  );
};

export default UniverseTabs;
