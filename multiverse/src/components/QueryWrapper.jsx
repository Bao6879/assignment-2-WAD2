import NotFound from "../pages/NotFound";

const QueryWrapper = ({ query, children }) => {
  if (query.isLoading) return <p>Loading...</p>;
  if (query.isError) {
    if (query.error.status === 404 || query.error.status === 400)
      return <NotFound />;
    return <p>Something went wrong</p>;
  }
  return children(query.data);
};

export default QueryWrapper;
