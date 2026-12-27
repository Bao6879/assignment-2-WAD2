import { Box } from "@mui/material";
import { Link } from "react-router";
import {
  gAlsoSx,
  gBioSx,
  gCreditSx,
  gImgSx,
  gLetterSx,
  gLinksSx,
  gNameSx,
  godCardSx,
  gPicSx,
  gPillSx,
  gTextSx,
  gTitleSx,
} from "../aiCSS/pantheonPage";
import { getGodColor } from "../utils";

const GodCard = ({ god, big }) => {
  const parts = god.fullTitle.split(", ");
  const main = parts.pop();
  const others = parts.join(", ");
  const color = getGodColor(god.rank, god.honoraryCouncil);

  return (
    <Box sx={godCardSx(color, big)} key={god._id}>
      <Box sx={gPicSx}>
        {god.image ? (
          <>
            <Box component="img" src={god.image} alt={god.name} sx={gImgSx} />
            <Box sx={gCreditSx}>{god.imageCredit}</Box>
          </>
        ) : (
          <Box sx={gLetterSx(color, big)}>{god.name[0]}</Box>
        )}
      </Box>
      <Box sx={gTextSx(big)}>
        <Box component={Link} to={"/gods/" + god._id} sx={gTitleSx(color, big)}>
          {main}
        </Box>
        <Box sx={gNameSx}>{god.name}</Box>
        <Box sx={gAlsoSx}>{others}</Box>
        <Box sx={gBioSx}>
          {god.bio ? god.bio : "I haven't written one for this one yet."}
        </Box>
        <Box sx={gLinksSx}>
          <Box component={Link} to={"/?godId=" + god._id} sx={gPillSx(color)}>
            Created universes...
          </Box>
          <Box
            component={Link}
            to={"/events?godId=" + god._id}
            sx={gPillSx(color)}
          >
            Involved in...
          </Box>
        </Box>
      </Box>{" "}
    </Box>
  );
};

export default GodCard;
