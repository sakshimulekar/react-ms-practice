import useAutocomplete from "../hook/useAutocomplete";
import SearchInput from "./SearchInput";
import SearchResult from "./SearchResult";

const AutoComplete = () => {
  const { query, setQuery, result, loading, error } = useAutocomplete();
  return (
    <div>
      <SearchInput
        value={query}
        setValue={setQuery}
        placeholder="search products"
      />
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {result.length > 0 && <SearchResult results={result} />}
    </div>
  );
};

export default AutoComplete;
