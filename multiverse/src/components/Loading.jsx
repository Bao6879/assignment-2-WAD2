import { Box, Skeleton } from "@mui/material";

const Loading = () => {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2, p: 3 }}>
      <Skeleton variant="rounded" height={120}></Skeleton>
      <Skeleton variant="rounded" height={120}></Skeleton>
      <Skeleton variant="rounded" height={120}></Skeleton>
    </Box>
  );
};

export default Loading;
