import { getGod } from "../../api/helper";
import { useQuery } from "@tanstack/react-query";
import QueryWrapper from "../components/QueryWrapper";
import PageBackerAddon from "../components/PageBackerAddon";
import { Box } from "@mui/material";
import { gGridSx, godsViewSx } from "../aiCSS/pantheonPage";
import GodCard from "../components/GodCard";
import { useParams } from "react-router";

const GodPage = () => {
  const { id } = useParams();
  const godQuery = useQuery({
    queryKey: ["god", id],
    queryFn: () => getGod(id),
  });
  return (
    <QueryWrapper query={godQuery}>
      {(god) => (
        <PageBackerAddon backTo={"/pantheon"} backLabel={"All gods"}>
          <Box sx={godsViewSx}>
            <Box sx={gGridSx}>
              <GodCard god={god} big={true}></GodCard>
            </Box>
          </Box>
        </PageBackerAddon>
      )}
    </QueryWrapper>
  );
};

export default GodPage;
