import ProductImage from "../components/ProductImage.jsx";
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard.jsx";
import { PRODUCTS, findProduct } from "../data/products.js";

export default function ProductPage({ id, onAdd }) {
  const product = findProduct(id);
  const [size, setSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState("");

  // Réinitialise le formulaire quand on change de produit
  useEffect(() => {
    setSize(null); setQty(1); setAdded(false); setError("");
  }, [id]);

  if (!product) {
    return (
      <div className="wrap page">
        <h1>Produit introuvable</h1>
        <a className="btn" href="#produits">Voir les produits</a>
      </div>
    );
  }

  const handleAdd = () => {
    if (!size) {
      setError("Choisis une taille avant d’ajouter au panier.");
      return;
    }
    onAdd(product.id, size, qty);
    setAdded(true);
    setError("");
  };

  return (
    <div className="wrap page">
      <p className="crumb"><a href="#accueil">Accueil</a> / <a href="#produits">Produits</a> / {product.name}</p>

      <div className="detail">
        <ProductImage product={product}>
          <span className="chip">{product.cat}</span>
        </ProductImage>

        <div>
          <h1>{product.name}</h1>
          <p className="price big-price">{product.price} TND</p>
          <p>{product.desc}</p>

          <strong>Taille</strong>
          <div className="sizes">
            {product.sizes.map((s) => (
              <button key={s} className={s === size ? "on" : ""} onClick={() => { setSize(s); setError(""); }}>{s}</button>
            ))}
          </div>
          {error && <p className="error" role="alert">{error}</p>}

          <strong>Quantité</strong>
          <div className="qty">
            <button aria-label="Moins" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
            <span>{qty}</span>
            <button aria-label="Plus" onClick={() => setQty(qty + 1)}>+</button>
          </div>

          <div className="actions">
            <button onClick={handleAdd}>Ajouter au panier</button>
            {added && <a className="btn ghost" href="#panier">Voir mon panier</a>}
          </div>
          {added && <p className="ok">Ajouté au panier.</p>}
        </div>
      </div>

      <h2 className="sec" style={{ marginTop: 56 }}>Dans le même style</h2>
      <div className="grid">
        {PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4).map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
