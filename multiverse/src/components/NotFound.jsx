import { Button, Paper } from "@mui/material";
import { Link } from "react-router";

const NotFound = () => {
  return (
    <Paper>
      This URL is wrong.
      <br />
      Or?
      <Button component={Link} to="/">
        Go back
      </Button>
    </Paper>
  );
};
export default NotFound;
