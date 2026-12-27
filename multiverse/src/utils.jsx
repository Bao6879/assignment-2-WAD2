import { Typography } from "@mui/material";
import darkTheme from "./theme";
import { STAR_COLOR } from "./aiCSS/galaxyPage";

export function formatScientific(number) {
  let num = parseFloat(number);
  if (num === 0) return "0";
  if (num >= 1e18) return Number((num / 1e18).toFixed(2)) + " Quintillion";
  else if (num >= 1e15) return Number((num / 1e15).toFixed(2)) + " Quadrillion";
  else if (num >= 1e12) return Number((num / 1e12).toFixed(2)) + " Trillion";
  else if (num >= 1e9) return Number((num / 1e9).toFixed(2)) + " Billion";
  else if (num >= 1e6) return Number((num / 1e6).toFixed(2)) + " Million";
  else if (num >= 1e3) return Number((num / 1e3).toFixed(2)) + " Thousand";
  else if (num >= 1) return Number(num.toFixed(2));
  else if (num * 1000 >= 1) return Number(num.toFixed(3));
  else return Number(num.toExponential(2));
}

export function romanTier(number) {
  const roman = ["I", "II", "III", "IV", "V", "VI", "VII"];
  return roman[number - 1];
}

export function getGodColor(rank, honoraryCouncil) {
  if (honoraryCouncil && rank === 8) return darkTheme.palette.rank[10];
  return darkTheme.palette.rank[rank];
}

export function getGodStyle(name, fullTitle, rank, honoraryCouncil) {
  if (!name) return <Typography sx={{ color: "grey" }}>Unknown</Typography>;
  return (
    <Typography sx={{ color: getGodColor(rank, honoraryCouncil) }}>
      {fullTitle}: {name}
    </Typography>
  );
}

export function setParam(searchParams, setSearchParams, key, value) {
  const next = new URLSearchParams(searchParams);
  if (value) next.set(key, value);
  else next.delete(key);
  setSearchParams(next);
}

export function starColor(type) {
  return type === "Black Dwarf"
    ? "#4a4a5c"
    : type[0] === "D"
      ? "#dfe8ff"
      : STAR_COLOR[type[0]];
}

export function sigilHue(id) {
  let hash = 0;
  for (let i in id) {
    hash = (hash * 12345 + id.charCodeAt(i) * 54321) % 1000000000;
  }
  return (hash * 9182737465) % 360;
}

export async function refreshAll(queryClient, refetchType) {
  return Promise.all([
    queryClient.invalidateQueries({
      queryKey: ["universes"],
      refetchType: refetchType,
    }),
    queryClient.invalidateQueries({
      queryKey: ["god"],
      refetchType: refetchType,
    }),
    queryClient.invalidateQueries({
      queryKey: ["galaxies"],
      refetchType: refetchType,
    }),
    queryClient.invalidateQueries({
      queryKey: ["starSystems"],
      refetchType: refetchType,
    }),
    queryClient.invalidateQueries({
      queryKey: ["celestialObjects"],
      refetchType: refetchType,
    }),
    queryClient.invalidateQueries({
      queryKey: ["civilizations"],
      refetchType: refetchType,
    }),
    queryClient.invalidateQueries({
      queryKey: ["events"],
      refetchType: refetchType,
    }),
  ]);
}

export function getView(searchParams) {
  const view = searchParams.get("view");
  return view || localStorage.getItem("defaultView") || "detailed";
}

export function getHandle(title) {
  let ret = "";
  title = title.toLowerCase();
  let i = title.length - 1;
  while (
    !(
      (title[i] >= "a" && title[i] <= "z") ||
      (title[i] >= "0" && title[i] <= "9")
    )
  ) {
    i--;
    if (i < 0) break;
  }
  while (
    (title[i] >= "a" && title[i] <= "z") ||
    (title[i] >= "0" && title[i] <= "9")
  ) {
    ret = title[i] + ret;
    i--;
    if (i < 0) break;
  }
  if (ret === "") return "LiterallyNotPossible";
  return ret;
}

export function lightPage(id, status, element) {
  const box = element.getBoundingClientRect();
  document.getElementById("ambient").style.setProperty("--h1", sigilHue(id));
  document
    .getElementById("ambient")
    .style.setProperty("--h2", (sigilHue(id) + 140) % 360);
  document
    .getElementById("ambient")
    .style.setProperty("--sat", status.includes("Heat Death") ? 25 : 85);
  document.getElementById("ambient").style.setProperty("--amb", 0.8);
  document
    .getElementById("ambient")
    .style.setProperty(
      "--ay",
      ((box.top + box.height / 2) / window.innerHeight) * 100,
    );
}

export function dimPage() {
  document.getElementById("ambient").style.setProperty("--amb", 0);
}

export function makeRandom(id) {
  let seed = 1;
  function fakeRandom() {
    seed = (seed * 98789) % 2147483647;
    return seed / 2147483647;
  }

  for (let i in id) {
    seed = (seed * 31 + id.charCodeAt(i)) % 2147483647;
    fakeRandom();
  }

  return fakeRandom;
}
