import { useSearchParams, Link } from "react-router";
import { Box, Tab, Tabs } from "@mui/material";
import { formatScientific, romanTier, setParam } from "../utils";
import {
  bodySx,
  CIV_STATUS_COLOR,
  drowSx,
  fileSx,
  headSx,
  headTitleSx,
  kvBoxSx,
  kvSx,
  kvValueSx,
  stampSx,
  TIER_COLOR,
  tierSx,
} from "../aiCSS/registry";
import Sigil from "./Sigil";
import { avgSx, barSx, markSx, trackSx } from "../aiCSS/ruler";
import { useQuery } from "@tanstack/react-query";
import { getComments } from "../../api/helper";
import CommentSection from "./CommentSection";

const CivilizationRecord = ({
  civilization,
  civilizations,
  systemById,
  galaxyById,
  universeById,
  events,
}) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const system = systemById[civilization.homeSystemId];
  const galaxy = system ? galaxyById[system.galaxyId] : undefined;
  const universe = galaxy ? universeById[galaxy.universeId] : undefined;

  const { data } = useQuery({
    queryKey: ["comments", "civilization", civilization._id],
    queryFn: () => getComments("civilization", civilization._id),
  });

  const threads = Object.values(data || {});
  let totalComments = 0;
  for (let i = 0; i < threads.length; i++) {
    totalComments += threads[i].children.length + 1;
  }

  const mine = [];
  for (let i in events) {
    for (let j in events[i].civilizationsInvolved) {
      if (
        civilization._id === events[i].civilizationsInvolved[j].civilizationId
      ) {
        mine.push({
          event: events[i],
          role: events[i].civilizationsInvolved[j].role,
        });
      }
    }
  }

  let avg = 0;
  for (let i in civilizations) {
    avg += civilizations[i].kardashevLevel;
  }
  avg /= civilizations.length;

  function position(level) {
    return (level / 4) * 100 + "%";
  }

  let tab = searchParams.get("tab") || "record";

  return (
    <Box>
      <Tabs
        value={tab}
        onChange={(e, value) =>
          setParam(searchParams, setSearchParams, "tab", value)
        }
      >
        <Tab value={"record"} label="Record"></Tab>
        <Tab value={"territory"} label="Territory"></Tab>
        <Tab value={"events"} label="Events"></Tab>
        <Tab
          value={"comments"}
          label={"Comments (" + totalComments + ")"}
        ></Tab>
      </Tabs>
      <Box sx={bodySx}>
        <Box sx={headSx}>
          <Sigil civ={civilization} size={96}></Sigil>
          <Box>
            <Box sx={fileSx}>Registry number {civilization._id.slice(-6)}</Box>
            <Box sx={headTitleSx}>{civilization.name}</Box>
            <Box sx={stampSx(CIV_STATUS_COLOR[civilization.status])}>
              {civilization.status}
            </Box>
          </Box>
        </Box>
        {tab === "record" ? (
          <Box>
            <Box sx={kvSx}>
              <Box sx={kvBoxSx}>
                Kardashev level
                <Box sx={kvValueSx}>
                  {civilization.kardashevLevel.toFixed(2)}
                </Box>
              </Box>
              <Box sx={kvBoxSx}>
                Population
                <Box sx={kvValueSx}>
                  {formatScientific(civilization.population)}
                </Box>
              </Box>
              <Box sx={kvBoxSx}>
                Home system
                <Box sx={kvValueSx}>{system ? system.name : "Missing"}</Box>
              </Box>
              <Box sx={kvBoxSx}>
                Universe
                <Box sx={kvValueSx}>{universe ? universe.name : "Missing"}</Box>
              </Box>
              <Box sx={kvBoxSx}>
                Galaxy
                <Box sx={kvValueSx}>{galaxy ? galaxy.name : "Missing"}</Box>
              </Box>
              <Box sx={kvBoxSx}>
                Last updated
                <Box sx={kvValueSx}>
                  {new Date(civilization.lastUpdated).toLocaleDateString(
                    "en-IE",
                  )}
                </Box>
              </Box>
            </Box>
            <Box sx={trackSx}>
              <Box sx={barSx}></Box>
              <Box sx={{ ...avgSx, left: position(avg) }}></Box>
              <Box
                sx={{
                  ...markSx(CIV_STATUS_COLOR[civilization.status]),
                  left: position(civilization.kardashevLevel),
                }}
              >
                {" "}
              </Box>
            </Box>
          </Box>
        ) : tab === "comments" ? (
          <CommentSection
            targetKind={"civilization"}
            targetId={civilization._id}
            key={civilization._id}
          ></CommentSection>
        ) : tab === "territory" ? (
          civilization.territory.length === 0 ? (
            "No conquered territory"
          ) : (
            civilization.territory.map((t) => (
              <Box sx={drowSx} key={t.systemId}>
                <Box>
                  {" "}
                  {systemById[t.systemId]
                    ? systemById[t.systemId].name
                    : "Missing"}{" "}
                </Box>
                <Box> Conquered {formatScientific(t.conqueredDate)} AC</Box>
              </Box>
            ))
          )
        ) : mine.length === 0 ? (
          "Not involved in any recorded events"
        ) : (
          mine.map((item) => (
            <Box
              component={Link}
              to={"/events?id=" + item.event._id}
              sx={drowSx}
              key={item.event._id}
            >
              <Box sx={tierSx(TIER_COLOR[item.event.interestTier], 30)}>
                {romanTier(item.event.interestTier)}
              </Box>
              <Box>
                In {item.event.name} as {item.role}
              </Box>
            </Box>
          ))
        )}
      </Box>
    </Box>
  );
};

export default CivilizationRecord;
