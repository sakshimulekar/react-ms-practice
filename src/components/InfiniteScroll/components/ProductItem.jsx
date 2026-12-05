export const ProductItem = ({ item }) => {
  return (
    <div
      style={{
        padding: "16px",
        marginBottom: "12px",
        border: "1px solid #ddd",
        borderRadius: "8px",
      }}
    >
      <p>{item.id}</p>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
    </div>
  );
};
