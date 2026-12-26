import { Box, Skeleton } from "@mui/material";

const Loading = () => {
  return (
    <Box>
      <Skeleton variant="rounded" height={120} sx={{ padding: 3 }}></Skeleton>
      <Skeleton variant="rounded" height={120} sx={{ padding: 3 }}></Skeleton>
      <Skeleton variant="rounded" height={120} sx={{ padding: 3 }}></Skeleton>
    </Box>
  );
};

export default Loading;
