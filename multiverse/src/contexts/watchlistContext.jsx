import { useContext, createContext } from "react";
import { AuthContext } from "./authContext";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  addToWatchlist,
  getWatchlist,
  removeFromWatchlist,
  setNotify,
} from "../../api/helper";

export const WatchlistContext = createContext(null); //eslint-disable-line

const WatchlistContextProvider = (props) => {
  const authContext = useContext(AuthContext);

  const isAuthenticated = authContext.isAuthenticated;

  const { data, isPending } = useQuery({
    queryKey: ["universes", "watchlist"],
    queryFn: getWatchlist,
    enabled: isAuthenticated,
  });

  const watchlist = data || [];
  const isLoading = isPending && isAuthenticated;
  const queryClent = useQueryClient();

  const addMutation = useMutation({
    mutationFn: (universeId) => addToWatchlist(universeId),
    onSuccess: () =>
      queryClent.invalidateQueries({ queryKey: ["universes", "watchlist"] }),
  });

  const removeMutation = useMutation({
    mutationFn: (universeId) => removeFromWatchlist(universeId),
    onSuccess: () =>
      queryClent.invalidateQueries({ queryKey: ["universes", "watchlist"] }),
  });

  const updateMutation = useMutation({
    mutationFn: (fields) => setNotify(fields.universeId, fields.notify),
    onSuccess: () =>
      queryClent.invalidateQueries({ queryKey: ["universes", "watchlist"] }),
  });

  function isWatched(id) {
    for (let i in watchlist) if (watchlist[i]._id === id) return true;
    return false;
  }

  function toggleNotify(id) {
    let notify = false;
    for (let i in watchlist)
      if (watchlist[i]._id === id) notify = watchlist[i].notify;
    updateMutation.mutate({ universeId: id, notify: !notify });
  }

  function toggleWatch(id) {
    if (isWatched(id)) removeMutation.mutate(id);
    else addMutation.mutate(id);
  }

  return (
    <WatchlistContext.Provider
      value={{ watchlist, isLoading, isWatched, toggleWatch, toggleNotify }}
    >
      {props.children}
    </WatchlistContext.Provider>
  );
};

export default WatchlistContextProvider;
