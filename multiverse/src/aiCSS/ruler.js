export const labSx = {
  display: "flex",
  justifyContent: "space-between",
  fontSize: 12,
  mb: "4px",
};
export const trackSx = { position: "relative", height: "34px" };
export const barSx = {
  position: "absolute",
  left: 0,
  right: 0,
  top: "14px",
  height: "4px",
  borderRadius: "2px",
  background: "linear-gradient(90deg, #2a3a6a, #3a2a5a 50%, #6a3a2a)",
};
export const tickSx = {
  position: "absolute",
  top: "9px",
  width: "1px",
  height: "14px",
  bgcolor: "#ffffff40",
};
export const tickLabSx = {
  position: "absolute",
  top: "24px",
  transform: "translateX(-50%)",
  fontSize: 9,
  color: "#ffffff55",
};
export const otherSx = {
  position: "absolute",
  top: "12px",
  width: "3px",
  height: "8px",
  ml: "-1.5px",
  borderRadius: "2px",
  bgcolor: "#ffffff35",
};
export const avgSx = {
  position: "absolute",
  top: "3px",
  width: "2px",
  height: "26px",
  ml: "-1px",
  bgcolor: "#ffd86b",
  boxShadow: "0 0 6px #ffd86b",
  "&::after": {
    content: '"avg"',
    position: "absolute",
    top: "-12px",
    left: "50%",
    transform: "translateX(-50%)",
    fontSize: 9,
    color: "#ffd86b",
  },
};
export const markSx = (colour) => ({
  position: "absolute",
  top: "9px",
  width: "14px",
  height: "14px",
  ml: "-7px",
  transform: "rotate(45deg)",
  borderRadius: "2px",
  bgcolor: colour,
  boxShadow: `0 0 12px ${colour}`,
});
export const vsSx = { fontSize: 11, color: "text.secondary", mt: "-2px" };
