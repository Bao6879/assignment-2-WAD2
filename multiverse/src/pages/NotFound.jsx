import { Button, Paper, Typography } from "@mui/material";
import { Link } from "react-router";
import { messageSx } from "../aiCSS/status";

const NotFound = ({ title = "wrong" }) => {
  return (
    <Paper sx={messageSx}>
      <Typography variant="h5">This URL is {title}.</Typography>
      <br />
      Or?
      <Button component={Link} to="/">
        Go back
      </Button>
    </Paper>
  );
};
export default NotFound;
