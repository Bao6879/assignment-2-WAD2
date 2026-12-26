import { useContext } from "react";
import { WatchlistContext } from "../contexts/watchlistContext";
import { useQuery } from "@tanstack/react-query";
import { getUniverses } from "../../api/helper";
import UniverseList from "../components/UniverseList";

const WatchlistPage = () => {
  const watchlistContext = useContext(WatchlistContext);

  const { watchlist, isLoading } = watchlistContext;

  const allQuery = useQuery({
    queryKey: ["universes", {}],
    queryFn: () => getUniverses(),
  });
  <UniverseList
    universes={watchlist}
    notify={true}
    view="compact"
    emptyMessage="No universes in your watchlist"
  ></UniverseList>;
};
