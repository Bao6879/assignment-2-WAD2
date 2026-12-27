import { useContext } from "react";
import { WatchlistContext } from "../contexts/watchlistContext";
import { useQuery } from "@tanstack/react-query";
import { getUniverses } from "../../api/helper";
import UniverseList from "../components/UniverseList";
import QueryWrapper from "../components/QueryWrapper";
import Loading from "../components/Loading";
import PageBackerAddon from "../components/PageBackerAddon";

const WatchlistPage = () => {
  const watchlistContext = useContext(WatchlistContext);

  const { watchlist, isLoading } = watchlistContext;

  const allQuery = useQuery({
    queryKey: ["universes", {}],
    queryFn: () => getUniverses(),
  });
  return (
    <QueryWrapper query={allQuery}>
      {(registry) =>
        isLoading ? (
          <Loading></Loading>
        ) : (
          <PageBackerAddon>
            <UniverseList
              universes={watchlist}
              registry={registry}
              showNotify={true}
              view="compact"
              emptyMessage="You gotta put stuff in here dawg"
            ></UniverseList>
          </PageBackerAddon>
        )
      }
    </QueryWrapper>
  );
};

export default WatchlistPage;
