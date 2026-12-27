import { Button, Paper, Typography } from "@mui/material";
import NotFound from "../pages/NotFound";
import Loading from "./Loading";
import { messageSx } from "../aiCSS/status";

const QueryWrapper = ({ query, children }) => {
  if (query.isLoading) return <Loading></Loading>;
  if (query.isError) {
    if (query.error.status === 404 || query.error.status === 400)
      return <NotFound />;
    return (
      <Paper sx={messageSx}>
        <Typography variant="h5">Smt broke ngl</Typography>
        <Button onClick={() => query.refetch()}>Try again?</Button>
      </Paper>
    );
  }
  return children(query.data);
};

export default QueryWrapper;
