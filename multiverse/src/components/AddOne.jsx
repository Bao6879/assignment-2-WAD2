import { Button, TextField } from "@mui/material";
import { useState } from "react";
import { addButtonSx } from "../aiCSS/forms";

const AddOne = ({ label, onAdd }) => {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");

  return open ? (
    <Button sx={addButtonSx} type="button" click={open}>
      {label}
    </Button>
  ) : (
    <TextField
      size="small"
      autoFocus
      value={text}
      onChange={() => setText(value)}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          if (text.trim()) {
            onAdd(text.trim());
            setText("");
            onclose();
          }
        } else if (e.key === "Escape") {
          e.stopPropagation();
          setText("");
          onclose();
        }
      }}
    ></TextField>
  );
};
export default AddOne;
