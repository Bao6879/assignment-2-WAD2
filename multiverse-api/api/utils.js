function escapeCharacters(str) {
  return str.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&");
}

export default escapeCharacters;
