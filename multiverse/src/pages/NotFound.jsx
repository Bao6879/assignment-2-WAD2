import { Button, Paper } from "@mui/material";
import { Link } from "react-router";

const NotFound = ({ title = "wrong" }) => {
  return (
    <Paper>
      This URL is {title}.
      <br />
      Or?
      <Button component={Link} to="/">
        Go back
      </Button>
    </Paper>
  );
};
export default NotFound;
