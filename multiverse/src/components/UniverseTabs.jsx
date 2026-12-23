import { useQuery } from "@tanstack/react-query";

const UniverseTabs = ({ universe }) => {
  const universeQuery = useQuery({
    queryKey: ["universes", id],
    queryFn: () => getUniverse(id),
  });

  const registryQuery = useQuery({
    queryKey: ["universes", {}],
    queryFn: () => getUniverses(),
  });
};

export default UniverseTabs;
