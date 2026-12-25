const line = "1px solid rgba(255,255,255,.08)";
const red = "#ff4d6d";

export const toolbarSx = {
  display: "flex",
  gap: "6px",
  flexWrap: "wrap",
  p: "10px 12px",
  borderBottom: line,
};
export const readOnlySx = {
  p: "10px 12px",
  fontSize: 12,
  color: "text.secondary",
  borderBottom: line,
};
export const formSx = {
  display: "flex",
  flexDirection: "column",
  maxHeight: "calc(100vh - 110px)",
  outline: "none",
};
export const formHeadSx = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  p: "14px 16px",
  borderBottom: line,
};
export const formBodySx = { p: "14px 16px", overflow: "auto", flex: 1 };
export const formFootSx = {
  display: "flex",
  justifyContent: "flex-end",
  p: "10px 16px",
  borderTop: line,
};
export const fieldGridSx = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "14px 12px",
};
export const wideSx = { gridColumn: "1 / -1" };
export const sectionTitleSx = {
  fontSize: 11,
  textTransform: "uppercase",
  letterSpacing: ".08em",
  color: "text.secondary",
  m: "18px 0 8px",
};
export const superclusterSx = { mb: "12px" };
export const chipRowSx = {
  display: "flex",
  flexWrap: "wrap",
  gap: "6px",
  alignItems: "center",
  mt: "6px",
};
export const addButtonSx = {
  border: "1px dashed rgba(255,255,255,.2)",
  color: "text.secondary",
  textTransform: "none",
};
export const warningSx = { color: "#ffc857", fontSize: 13, mt: "10px" };
export const dangerSx = {
  mt: "22px",
  pt: "14px",
  borderTop: `1px dashed ${red}44`,
  display: "flex",
  gap: "10px",
  alignItems: "center",
  flexWrap: "wrap",
  fontSize: 13,
};
export const deleteButtonSx = { color: red, border: `1px solid ${red}66` };
export const nestSx = {
  borderLeft: "2px solid rgba(255,255,255,.08)",
  pl: "12px",
  mt: "12px",
};
