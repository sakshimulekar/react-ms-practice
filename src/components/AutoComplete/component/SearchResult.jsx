const SearchResult = ({ results }) => {
  return (
    <div style={{ maxHeight: "300px", overflowY: "auto", marginTop: "10px" }}>
      {results.map((item) => (
        <div
          key={item.id}
          style={{ border: "1px solid #ccc", padding: "10px", margin: "5px" }}
        >
          <h4>{item.title}</h4>
          <p>{item.description}</p>
        </div>
      ))}
    </div>
  );
};

export default SearchResult;
