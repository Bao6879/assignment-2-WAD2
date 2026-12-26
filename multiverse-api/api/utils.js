export function escapeCharacters(str) {
  if (Array.isArray(str)) str = str[0];
  return str.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&");
}

export const positiveValidate = {
  validator: (val) => val > 0,
  message: "Must be positive.",
};
export const xNumber = (x) => ({
  validator: (v) => v.length === x,
  message: "Must have exactly " + x + " elements.",
});
export const parentExists = (Model) => ({
  validator: async (v) => {
    const tmp = await Model.findById(v);
    return tmp !== null;
  },
  message: "Parent doesn't exist.",
});
