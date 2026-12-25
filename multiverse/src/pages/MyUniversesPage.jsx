import { useContext, useState } from "react";
import { AuthContext } from "../contexts/authContext";
import { useQuery } from "@tanstack/react-query";
import { getUniverses } from "../../api/helper";
import QueryWrapper from "../components/QueryWrapper";
import PageBackerAddon from "../components/PageBackerAddon";
import { Button, Paper } from "@mui/material";
import UniverseForm from "../components/UniverseForm";
import EditToolbar from "../components/EditToolbar";
import UniverseList from "../components/UniverseList";

const MyUniversesPage = () => {
  const authContext = useContext(AuthContext);

  const [creating, setCreating] = useState(false);
  const god = authContext.god;

  const yourQuery = useQuery({
    queryKey: ["universes", { godId: god._id }],
    queryFn: () => getUniverses({ godId: god._id }),
  });

  const allQuery = useQuery({
    queryKey: ["universes", {}],
    queryFn: () => getUniverses(),
  });

  return (
    <QueryWrapper query={allQuery}>
      {(all) => (
        <QueryWrapper query={yourQuery}>
          {(mine) => (
            <PageBackerAddon backTo="/" backLabel="Multiverse">
              {creating ? (
                <Paper>
                  <UniverseForm
                    onClose={() => setCreating(false)}
                  ></UniverseForm>
                </Paper>
              ) : (
                <>
                  <EditToolbar>
                    <Button onClick={() => setCreating(true)}>
                      Add new universe
                    </Button>
                  </EditToolbar>
                  <UniverseList
                    universes={mine}
                    registry={all}
                    view="compact"
                    emptyMessage="Nothing here..."
                  ></UniverseList>
                </>
              )}
            </PageBackerAddon>
          )}
        </QueryWrapper>
      )}
    </QueryWrapper>
  );
};

export default MyUniversesPage;
