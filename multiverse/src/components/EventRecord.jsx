import { useSearchParams, Link } from "react-router";
import { Box, Tab, Tabs } from "@mui/material";
import { formatScientific, getGodStyle, romanTier, setParam } from "../utils";
import {
  bodySx,
  docSx,
  drowSx,
  fileSx,
  headSx,
  headTitleSx,
  kvBoxSx,
  kvSx,
  kvValueSx,
  stampSx,
  subHeadSx,
  TIER_COLOR,
  tierSx,
} from "../aiCSS/registry";
import Sigil from "./Sigil";
import { useQuery } from "@tanstack/react-query";
import { getComments } from "../../api/helper";
import CommentSection from "./CommentSection";

const EventRecord = ({
  event,
  civilizationById,
  systemById,
  universeById,
  godById,
}) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const universe = universeById[event.universeId];
  let tab = searchParams.get("tab") || "record";

  const { data } = useQuery({
    queryKey: ["comments", "event", event._id],
    queryFn: () => getComments("event", event._id),
  });

  const threads = Object.values(data || {});
  let totalComments = 0;
  for (let i = 0; i < threads.length; i++) {
    totalComments += threads[i].children.length + 1;
  }

  return (
    <Box>
      <Tabs
        value={tab}
        onChange={(e, value) =>
          setParam(searchParams, setSearchParams, "tab", value)
        }
      >
        <Tab value={"record"} label="Record"></Tab>
        <Tab value={"involved"} label="Involved"></Tab>
        <Tab
          value={"comments"}
          label={"Comments (" + totalComments + ")"}
        ></Tab>
      </Tabs>
      <Box sx={bodySx}>
        <Box sx={headSx}>
          <Box sx={tierSx(TIER_COLOR[event.interestTier], 96)}>
            {romanTier(event.interestTier)}
          </Box>
          <Box>
            <Box sx={fileSx}>Registry number {event._id.slice(-6)}</Box>
            <Box sx={headTitleSx}>{event.name}</Box>
            <Box sx={stampSx(TIER_COLOR[event.interestTier])}>
              Interest tier {romanTier(event.interestTier)}
            </Box>
          </Box>
        </Box>
        {tab === "record" ? (
          <Box>
            <Box sx={docSx}>
              {event.description.length === 0
                ? "Guess I forgot to write one."
                : event.description}
            </Box>
            <Box sx={kvSx}>
              <Box sx={kvBoxSx}>
                Universe
                <Box sx={kvValueSx}>{universe ? universe.name : "Missing"}</Box>
              </Box>
              <Box sx={kvBoxSx}>
                When
                <Box sx={kvValueSx}>{formatScientific(event.timestamp)} AC</Box>
              </Box>
              <Box sx={kvBoxSx}>
                Last updated
                <Box sx={kvValueSx}>
                  {new Date(event.lastUpdated).toLocaleDateString("en-IE")}
                </Box>
              </Box>
            </Box>
          </Box>
        ) : tab === "comments" ? (
          <CommentSection
            targetKind={"event"}
            targetId={event._id}
            key={event._id}
          ></CommentSection>
        ) : (
          <Box>
            <Box sx={subHeadSx}> Civilizations </Box>
            <Box>
              {event.civilizationsInvolved.length === 0
                ? "NO ONE was involved."
                : event.civilizationsInvolved.map((entry) => {
                    const civ = civilizationById[entry.civilizationId];
                    return civ ? (
                      <Box
                        component={Link}
                        to={"/civilizations?id=" + civ._id}
                        sx={drowSx}
                        key={entry._id}
                      >
                        <Sigil civ={civ} size={30}></Sigil>
                        <Box>
                          {" "}
                          {civ.name}, {entry.role}{" "}
                        </Box>
                      </Box>
                    ) : (
                      <Box sx={drowSx} key={entry._id}>
                        Missing, {entry.role}
                      </Box>
                    );
                  })}
            </Box>
            <Box sx={subHeadSx}> Gods </Box>
            <Box>
              {event.godsInvolved.length === 0
                ? "NO ONE was involved."
                : event.godsInvolved.map((entry) => {
                    const god = godById[entry.godId];
                    return (
                      <Box sx={drowSx} key={entry._id}>
                        {god
                          ? getGodStyle(
                              god.name,
                              god.fullTitle,
                              god.rank,
                              god.honoraryCouncil,
                            )
                          : getGodStyle()}
                        <Box>
                          {entry.action}, because of {entry.reason}
                        </Box>
                      </Box>
                    );
                  })}
            </Box>
            <Box sx={subHeadSx}> Star Systems</Box>
            <Box>
              {event.systemsInvolved.length === 0
                ? "NOTHING was involved."
                : event.systemsInvolved.map((entry) => {
                    const system = systemById[entry.systemId];
                    return (
                      <Box sx={drowSx} key={entry._id}>
                        <Box>{system ? system.name : "Missing"}</Box>
                        <Box>{entry.role}</Box>
                      </Box>
                    );
                  })}
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default EventRecord;
