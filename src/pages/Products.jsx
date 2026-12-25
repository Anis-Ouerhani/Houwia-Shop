import { useState } from "react";
import ProductCard from "../components/ProductCard.jsx";
import { PRODUCTS, CATEGORIES } from "../data/products.js";

export default function Products() {
  const [cat, setCat] = useState("Tous");
  const list = cat === "Tous" ? PRODUCTS : PRODUCTS.filter((p) => p.cat === cat);

  return (
    <div className="wrap page">
      <h1>Tous les produits</h1>
      <div className="filters">
        {CATEGORIES.map((c) => (
          <button key={c} className={c === cat ? "on" : ""} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <div className="grid">
        {list.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
