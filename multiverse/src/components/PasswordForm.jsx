import { TextField } from "@mui/material";

const PasswordForm = () => {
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
    e.preventDefault();
    setMessage("");
    if (signupMode) {
      for (let i in rules) {
        if (!rules[i].test(password)) {
          setMessage("Password needs to be STRONGER!");
          return;
        }
      }
      if (password !== passwordAgain) {
        setMessage("Passwords do not match!");
        return;
      }
    }
    setFieldErrors({});
    try {
      if (signupMode) {
        await context.signupMutation.mutateAsync({
          username,
          password,
          name,
          fullTitle,
          secretCode,
        });
      } else {
        await context.loginMutation.mutateAsync({
          username,
          password,
        });
      }
    } catch (error) {
      if (error.data && error.data.errors) setFieldErrors(error.data.errors);
      else setMessage(error.message);
    }
  }

  return (
    <>
      <TextField type="password" label="Current"></TextField>
      <TextField type="password" label="New"></TextField>
      {ruleLines}
      <TextField type="password" label="Confirm"></TextField>
      <Button variant="contained" onClick={() => handleSubmit()}>
        Change
      </Button>
    </>
  );
};

export default PasswordForm;
