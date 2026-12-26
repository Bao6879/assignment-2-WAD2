import { useContext } from "react";
import { AuthContext } from "../contexts/authContext";
import { IconButton } from "@mui/material";
import { NotificationsActive, NotificationsOff } from "@mui/icons-material";
import { WatchlistContext } from "../contexts/watchlistContext";

const NotifyButton = ({ universeId }) => {
  const authContext = useContext(AuthContext);
  const watchlistContext = useContext(WatchlistContext);

  const isAuthenticated = authContext.isAuthenticated;
  const watchlist = watchlistContext.watchlist;

  let notified = false;
  for (let i in watchlist)
    if (watchlist[i]._id === universeId) notified = watchlist[i].notify;

  if (!isAuthenticated) return null;
  return (
    <IconButton
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        watchlistContext.toggleNotify(universeId);
      }}
    >
      {notified ? <NotificationsActive /> : <NotificationsOff />}
    </IconButton>
  );
};

export default NotifyButton;
