import { useQuery } from "@tanstack/react-query";
import { getGods } from "../../api/helper";
import QueryWrapper from "../components/QueryWrapper";
import { Box, Pagination } from "@mui/material";
import {
  gGridSx,
  gHeadingSx,
  godsViewSx,
  gTopSx,
  toggleLinkSx,
  toggleSx,
} from "../aiCSS/pantheonPage";
import { Link, useLocation } from "react-router";
import GodCard from "../components/GodCard";
import { useSearchParams } from "react-router";
import { setParam } from "../utils";

const PantheonPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const godsQuery = useQuery({
    queryKey: ["gods", {}],
    queryFn: () => getGods(),
  });

  const pathname = useLocation().pathname;

  return (
    <QueryWrapper query={godsQuery}>
      {(gods) => {
        const tmp = [];
        for (let i in gods) {
          if (pathname === "/pantheon") {
            if (gods[i].rank <= 7) tmp.push(gods[i]);
          } else if (gods[i].rank === 8) tmp.push(gods[i]);
        }
        gods = tmp;
        const page = Number(searchParams.get("page")) || 1;
        const count = Math.ceil(gods.length / 12);
        gods =
          pathname === "/pantheon/minor"
            ? gods.slice((page - 1) * 12, page * 12)
            : gods;
        return (
          <Box sx={godsViewSx}>
            <Box sx={gTopSx}>
              <Box sx={gHeadingSx}>
                {pathname === "/pantheon"
                  ? "The Council of Seven"
                  : "Minor Gods"}
              </Box>
              <Box sx={toggleSx}>
                <Box
                  component={Link}
                  to="/pantheon"
                  sx={toggleLinkSx(pathname === "/pantheon")}
                >
                  The Council
                </Box>
                <Box
                  component={Link}
                  to="/pantheon/minor"
                  sx={toggleLinkSx(pathname === "/pantheon/minor")}
                >
                  Minor Gods
                </Box>
              </Box>
            </Box>
            <Box sx={gGridSx}>
              {gods.map((god) => (
                <GodCard key={god._id} god={god} big={god.rank === 1} />
              ))}
            </Box>
            {pathname === "/pantheon/minor" ? (
              <Pagination
                count={count}
                page={page}
                onChange={(e, value) => {
                  setParam(searchParams, setSearchParams, "page", value);
                }}
              ></Pagination>
            ) : null}
          </Box>
        );
      }}
    </QueryWrapper>
  );
};

export default PantheonPage;
