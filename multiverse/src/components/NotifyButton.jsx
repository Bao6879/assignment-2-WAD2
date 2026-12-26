import { useContext } from "react";
import { AuthContext } from "../contexts/authContext";
import { IconButton } from "@mui/material";
import { NotificationsActive, NotificationsOff } from "@mui/icons-material";
import { WatchlistContext } from "../contexts/watchlistContext";

const NotifyButton = ({ universeId }) => {
  const authContext = useContext(AuthContext);
  const watchlistContext = useContext(WatchlistContext);

  const isAuthenticated = authContext.isAuthenticated;

  if (!isAuthenticated) return null;
  return (
    <IconButton
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        watchlistContext.toggleNotify(universeId);
      }}
    >
      {watchlistContext.isWatched(universeId) ? (
        <NotificationsOff />
      ) : (
        <NotificationsActive />
      )}
    </IconButton>
  );
};

export default NotifyButton;
