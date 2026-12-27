import { Paper, Tabs, Tab, Box, Button } from "@mui/material";
import { useSearchParams } from "react-router";
import {
  groupSx,
  itemSx,
  listSx,
  nameSx,
  sideSx,
  subSx,
} from "../aiCSS/universeTab";
import { Link } from "react-router";
import { starColor, formatScientific, setParam } from "../utils";
import { civHomeSx } from "../aiCSS/galaxyPage";
import { useState, useContext } from "react";
import EditToolbar from "./EditToolbar";
import GalaxyForm from "./GalaxyForm";
import { AuthContext } from "../contexts/authContext";
import ObjectForm from "./ObjectForm";
import StarSystemForm from "./StarSystemForm";

const GalaxyTabs = ({ systems, objects, civs, events, galaxy, universe }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [form, setForm] = useState(null);
  const [editing, setEditing] = useState(null);

  const authContext = useContext(AuthContext);
  const tab = searchParams.get("tab") || "systems";
  const canWrite = authContext.canWrite;

  const systemLabel = "Star systems (" + systems.length + ")";
  const objectLabel = "Objects (" + objects.length + ")";

  return (
    <Paper sx={{ mt: 3, maxWidth: 470 }}>
      {form === "galaxy" && universe ? (
        <GalaxyForm
          systemCount={systems.length}
          objectCount={objects.length}
          universe={universe}
          galaxy={galaxy}
          onClose={() => setForm(null)}
        ></GalaxyForm>
      ) : form === "object" ? (
        <ObjectForm
          celestialObject={editing}
          onClose={() => setForm(null)}
        ></ObjectForm>
      ) : form === "system" ? (
        <StarSystemForm
          galaxyId={galaxy._id}
          onClose={() => setForm(null)}
        ></StarSystemForm>
      ) : form !== null ? (
        <Button onClick={() => setForm(null)}>Cancel</Button>
      ) : (
        <>
          <EditToolbar>
            <Button onClick={() => setForm("galaxy")}>Edit galaxy</Button>
            <Button onClick={() => setForm("system")}>Add star system</Button>
          </EditToolbar>
          <Tabs
            variant="fullWidth"
            value={tab}
            onChange={(e, clicked) =>
              setParam(searchParams, setSearchParams, "tab", clicked)
            }
          >
            <Tab value="systems" label={systemLabel} />
            <Tab value="objects" label={objectLabel} />
          </Tabs>

          <Box sx={listSx}>
            {tab === "systems" ? (
              systems.length === 0 ? (
                <Box sx={groupSx}> No star systems found </Box>
              ) : (
                systems.map((system) => {
                  let planetCount = 0,
                    moonCount = 0;
                  let sideText = "";
                  for (let i in system.stars) {
                    planetCount += system.stars[i].planets.length;
                    for (let j in system.stars[i].planets) {
                      moonCount += system.stars[i].planets[j].moons.length;
                    }
                  }

                  const names = [];
                  for (let i in civs) {
                    if (civs[i].homeSystemId === system._id) {
                      names.push(civs[i].name);
                    }
                  }
                  if (names.length === 0) {
                    for (let i in events) {
                      for (let j in events[i].systemsInvolved) {
                        if (
                          events[i].systemsInvolved[j].systemId === system._id
                        )
                          names.push(events[i].name);
                      }
                    }
                    if (names.length !== 0) {
                      sideText = (
                        <Box>{"Involved in " + names.length + " events"}</Box>
                      );
                    }
                  } else {
                    sideText = (
                      <Box sx={civHomeSx}>{"Home of " + names.join(", ")}</Box>
                    );
                  }
                  return (
                    <Box
                      component={Link}
                      to={"/systems/" + system._id}
                      sx={itemSx}
                      key={system._id}
                    >
                      <Box sx={nameSx}>{system.name}</Box>
                      <Box sx={sideSx}>{sideText}</Box>
                      <Box sx={subSx}>
                        {system.stars.map((star) => {
                          return (
                            <Box component="span" sx={{ mr: 1 }} key={star._id}>
                              <Box
                                component="span"
                                sx={{ color: starColor(star.type) }}
                              >
                                .O.
                              </Box>
                              {star.type}
                            </Box>
                          );
                        })}
                        {planetCount} planets, {moonCount} moons
                      </Box>
                    </Box>
                  );
                })
              )
            ) : objects.length === 0 ? (
              <Box sx={groupSx}>No objects recorded</Box>
            ) : (
              objects.map((object) => (
                <Box
                  sx={{ ...itemSx, cursor: canWrite ? "pointer" : "default" }}
                  key={object._id}
                  onClick={() => {
                    if (canWrite) {
                      setEditing(object);
                      setForm("object");
                    }
                  }}
                >
                  <Box sx={nameSx}>{object.name}</Box>
                  <Box sx={sideSx}>{formatScientific(object.mass)} SM</Box>
                  <Box sx={subSx}>
                    {object.type}, {formatScientific(object.age)} years
                  </Box>
                </Box>
              ))
            )}
          </Box>
        </>
      )}
    </Paper>
  );
};

export default GalaxyTabs;
