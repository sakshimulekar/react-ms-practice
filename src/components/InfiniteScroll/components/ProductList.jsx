import { ProductItem } from "./ProductItem";

export const ProductList = ({ items }) => {
  return (
    <>
      {items.map((item) => (
        <ProductItem key={item.id} item={item} />
      ))}
    </>
  );
};
