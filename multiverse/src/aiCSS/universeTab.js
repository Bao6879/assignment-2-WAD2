export const listSx = {
  p: "6px 10px 12px",
  maxHeight: "calc(100vh - 120px)",
  overflow: "auto",
};
export const groupSx = {
  fontSize: 11,
  textTransform: "uppercase",
  letterSpacing: ".08em",
  color: "text.secondary",
  m: "12px 6px 6px",
};
export const itemSx = {
  display: "grid",
  gridTemplateColumns: "1fr auto",
  gap: "2px 10px",
  p: "10px 12px",
  borderRadius: "10px",
  border: "1px solid transparent",
  textDecoration: "none",
  color: "inherit",
  "&:hover": {
    bgcolor: "rgba(255,255,255,.05)",
    borderColor: "rgba(255,255,255,.08)",
  },
};
export const nameSx = { fontWeight: 700 };
export const sideSx = {
  fontSize: 12,
  color: "text.secondary",
  textAlign: "right",
};
export const subSx = {
  gridColumn: "1 / -1",
  fontSize: 12,
  color: "text.secondary",
};
