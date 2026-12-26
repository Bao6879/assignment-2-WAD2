import { useContext } from "react";
import { AuthContext } from "../contexts/authContext";
import { IconButton } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { WatchlistContext } from "../contexts/watchlistContext";

const WatchButton = ({ universeId }) => {
  const authContext = useContext(AuthContext);
  const watchlistContext = useContext(WatchlistContext);

  const isAuthenticated = authContext.isAuthenticated;

  if (!isAuthenticated) return null;
  return (
    <IconButton
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        watchlistContext.toggleWatch(universeId);
      }}
    >
      {watchlistContext.isWatched(universeId) ? (
        <Visibility />
      ) : (
        <VisibilityOff />
      )}
    </IconButton>
  );
};

export default WatchButton;
