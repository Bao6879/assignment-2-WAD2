import { Button, TextField } from "@mui/material";
import { useState } from "react";
import { addButtonSx } from "../aiCSS/forms";

const AddOne = ({ label, onAdd }) => {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");

  return !open ? (
    <Button sx={addButtonSx} type="button" onClick={() => setOpen(true)}>
      {label}
    </Button>
  ) : (
    <TextField
      size="small"
      autoFocus
      value={text}
      onChange={(e) => setText(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          if (text.trim()) {
            onAdd(text.trim());
            setText("");
            setOpen(false);
          }
        } else if (e.key === "Escape") {
          e.stopPropagation();
          setText("");
          setOpen(false);
        }
      }}
    ></TextField>
  );
};
export default AddOne;
