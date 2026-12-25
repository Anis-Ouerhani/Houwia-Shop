import ProductImage from "./ProductImage.jsx";
export default function ProductCard({ product }) {
  return (
    <a className="card" href={"#produit-" + product.id}>
      <ProductImage product={product}>
        <span className="chip">{product.cat}</span>
      </ProductImage>
      <h3>{product.name}</h3>
      <p className="price">{product.price} TND</p>
    </a>
  );
}
