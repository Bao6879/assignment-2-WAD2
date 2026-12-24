const line = "#24243a";

export const godsViewSx = { maxWidth: 1240, mx: "auto", p: "30px 24px 70px" };
export const gTopSx = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: "20px",
  mb: "22px",
};
export const gHeadingSx = { m: 0, font: "400 38px/1.1 Georgia, serif" };
export const toggleSx = {
  display: "flex",
  border: "1px solid " + line,
  borderRadius: "12px",
  overflow: "hidden",
};
export const toggleLinkSx = (on) => ({
  p: "11px 16px",
  fontSize: 14,
  fontWeight: 600,
  textDecoration: "none",
  bgcolor: on ? "#2a2a44" : "#151522",
  color: on ? "#e9e9f2" : "#8a8aa3",
});
export const gGridSx = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", lg: "1fr 1fr" },
  gap: "20px",
};
export const godCardSx = (colour, big) => ({
  display: "grid",
  gridTemplateColumns: { xs: "1fr", sm: big ? "400px 1fr" : "190px 1fr" },
  gridColumn: { lg: big ? "1 / -1" : "auto" },
  minHeight: big ? 380 : 264,
  borderRadius: "16px",
  overflow: "hidden",
  bgcolor: "#10101a",
  border: "1px solid " + colour + "44",
  "&:hover": { borderColor: colour },
});
export const gPicSx = {
  position: "relative",
  overflow: "hidden",
  display: "grid",
  placeItems: "center",
  bgcolor: "#050509",
  minHeight: 210,
};
export const gImgSx = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  objectFit: "cover",
};
export const gLetterSx = (colour, big) => ({
  width: big ? 168 : 96,
  height: big ? 168 : 96,
  borderRadius: "50%",
  display: "grid",
  placeItems: "center",
  border: "2px solid " + colour,
  color: colour,
  font: "400 " + (big ? 84 : 46) + "px/1 Georgia, serif",
});
export const gCreditSx = {
  position: "absolute",
  left: 0,
  right: 0,
  bottom: 0,
  p: "22px 12px 8px",
  fontSize: 12,
  color: "#e9e9f2",
  background: "linear-gradient(transparent, #000c)",
};
export const gTextSx = (big) => ({
  p: big ? "36px 40px 32px" : "22px 24px 20px",
  display: "flex",
  flexDirection: "column",
  minWidth: 0,
});
export const gTitleSx = (colour, big) => ({
  color: colour,
  textDecoration: "none",
  font: "400 " + (big ? 54 : 30) + "px/1.1 Georgia, serif",
  "&:hover": { textDecoration: "underline" },
});
export const gNameSx = {
  mt: "6px",
  fontSize: 16,
  fontWeight: 600,
  overflowWrap: "anywhere",
};
export const gAlsoSx = { mt: "4px", color: "#a3a3ba", fontSize: 14 };
export const gBioSx = {
  m: "14px 0 18px",
  font: "15px/1.6 Georgia, serif",
  color: "#d9d9e6",
  maxWidth: "62ch",
};
export const gLinksSx = {
  mt: "auto",
  display: "flex",
  gap: "8px",
  flexWrap: "wrap",
};
export const gPillSx = (colour) => ({
  color: "#e9e9f2",
  textDecoration: "none",
  fontSize: 14,
  p: "7px 14px",
  borderRadius: "999px",
  border: "1px solid " + line,
  bgcolor: "#ffffff0a",
  "&:hover": { borderColor: colour },
});
