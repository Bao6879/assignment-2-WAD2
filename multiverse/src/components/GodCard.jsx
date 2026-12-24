import { Box } from "@mui/material";
import { Link } from "react-router";
import darkTheme from "../theme";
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

const GodCard = ({ god, big }) => {
  const parts = god.fullTitle.split(", ");
  const main = parts.pop();
  const others = parts.join(", ");

  return (
    <Box sx={godCardSx(darkTheme.palette.rank[god.rank], big)} key={god._id}>
      <Box sx={gPicSx}>
        {god.image ? (
          <>
            <Box component="img" src={god.image} alt={god.name} sx={gImgSx} />
            <Box sx={gCreditSx}>{god.imageCredit}</Box>
          </>
        ) : (
          <Box sx={gLetterSx(darkTheme.palette.rank[god.rank], big)}>
            {god.name[0]}
          </Box>
        )}
      </Box>
      <Box sx={gTextSx(big)}>
        <Box
          component={Link}
          to={"/gods/" + god._id}
          sx={gTitleSx(darkTheme.palette.rank[god.rank], big)}
        >
          {main}
        </Box>
        <Box sx={gNameSx}>{god.name}</Box>
        <Box sx={gAlsoSx}>{others}</Box>
        <Box sx={gBioSx}>{god.bio ? god.bio : "No bio available."}</Box>
        <Box sx={gLinksSx}>
          <Box
            component={Link}
            to={"/?godId=" + god._id}
            sx={gPillSx(darkTheme.palette.rank[god.rank])}
          >
            Created universes...
          </Box>
          <Box
            component={Link}
            to={"/events?godId=" + god._id}
            sx={gPillSx(darkTheme.palette.rank[god.rank])}
          >
            Involved in...
          </Box>
        </Box>
      </Box>{" "}
    </Box>
  );
};

export default GodCard;
