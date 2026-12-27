import { Chip } from "@mui/material";
import { setParam } from "../utils";
import { useSearchParams } from "react-router";

const FilterChips = ({ chips }) => {
  const [searchParams, setSearchParams] = useSearchParams();

  return chips.map((chip) => (
    <Chip
      key={chip.key}
      label={chip.label}
      sx={chip.sx}
      onDelete={() => setParam(searchParams, setSearchParams, chip.key, "")}
    />
  ));
};

export default FilterChips;
