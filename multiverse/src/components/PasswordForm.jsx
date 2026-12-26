import { TextField, Button, Typography } from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { updateMe } from "../../api/helper";

const PasswordForm = () => {
  const [password, setPassword] = useState("");
  const [current, setCurrent] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const rules = [
    { label: "8+ characters", test: (s) => s.length >= 8 },
    { label: "a number", test: (s) => /[0-9]/.test(s) },
    { label: "a lowercase character", test: (s) => /[a-z]/.test(s) },
    { label: "an uppercase character", test: (s) => /[A-Z]/.test(s) },
    {
      label: "a special character",
      test: (s) => /[!@#$%^&*()_+~`|}{:;?><,./-]/.test(s),
    },
  ];

  const mutation = useMutation({
    mutationFn: updateMe,
  });

  const ruleLines = [];
  for (let i in rules) {
    const ok = rules[i].test(password);
    ruleLines.push(
      <Typography key={i}>
        {ok ? "✓ " : "✗ "}
        {rules[i].label}
      </Typography>,
    );
  }

  async function handleSubmit() {
    setMessage("");
    setFieldErrors({});
    for (let i in rules) {
      if (!rules[i].test(password)) {
        setMessage("Password needs to be STRONGER!");
        return;
      }
    }
    if (password !== confirm) {
      setMessage("Passwords do not match!");
      return;
    }
    setFieldErrors({});
    try {
      await mutation.mutateAsync({
        currentPassword: current,
        newPassword: password,
      });
      setMessage("Password changed!");
      setConfirm("");
      setCurrent("");
      setPassword("");
    } catch (error) {
      if (error.data && error.data.errors) setFieldErrors(error.data.errors);
      else setMessage(error.message);
    }
  }

  return (
    <>
      <TextField
        type="password"
        label="Current"
        value={current}
        helperText={fieldErrors.currentPassword}
        onChange={(e) => setCurrent(e.target.value)}
      ></TextField>
      <TextField
        type="password"
        label="New"
        value={password}
        helperText={fieldErrors.password}
        onChange={(e) => setPassword(e.target.value)}
      ></TextField>
      {ruleLines}
      <TextField
        type="password"
        label="Confirm"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
      ></TextField>
      {message}
      <Button variant="contained" onClick={handleSubmit}>
        Change
      </Button>
    </>
  );
};

export default PasswordForm;
