import { Box, Button, Typography } from "@mui/material";
import NotFound from "../pages/NotFound";
import Loading from "./Loading";

const QueryWrapper = ({ query, children }) => {
  if (query.isLoading) return <Loading></Loading>;
  if (query.isError) {
    if (query.error.status === 404 || query.error.status === 400)
      return <NotFound />;
    return (
      <Box>
        <Typography>Smt broke ngl</Typography>
        <Button onClick={() => query.refetch()}>Try again?</Button>
      </Box>
    );
  }
  return children(query.data);
};

export default QueryWrapper;
