const GodCard = ({ god }) => {
  const parts = god.fullTitle.split(", ");
  const main = parts.pop();
  const others = parts.join(", ");

  return (
    <Box
      sx={godCardSx(darkTheme.palette.rank[god.rank], god.rank === 1)}
      key={god._id}
    >
      <Box sx={gPicSx}>
        {god.image ? (
          <>
            <Box component="img" src={god.image} alt={god.name} sx={gImgSx} />
            <Box sx={gCreditSx}>{god.imageCredit}</Box>
          </>
        ) : (
          <Box sx={gLetterSx(darkTheme.palette.rank[god.rank], god.rank === 1)}>
            {god.name[0]}
          </Box>
        )}
      </Box>
      <Box sx={gTextSx(god.rank === 1)}>
        <Box
          component={Link}
          to={"/gods/" + god._id}
          sx={gTitleSx(darkTheme.palette.rank[god.rank], god.rank === 1)}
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
