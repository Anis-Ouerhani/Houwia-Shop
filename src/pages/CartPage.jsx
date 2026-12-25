import ProductImage from "../components/ProductImage.jsx";
import Summary from "../components/Summary.jsx";
import { findProduct } from "../data/products.js";

export default function CartPage({ cart, onQty, onRemove }) {
  if (cart.length === 0) {
    return (
      <div className="wrap page empty">
        <h1>Ton panier est vide</h1>
        <p>Ajoute un produit pour commencer.</p>
        <a className="btn" href="#produits">Voir les produits</a>
      </div>
    );
  }

  return (
    <div className="wrap page">
      <h1>Ton panier</h1>
      <div className="panel" style={{ maxWidth: 680 }}>
        {cart.map((item) => {
          const p = findProduct(item.id);
          return (
            <div className="line" key={item.id + item.size}>
              <ProductImage product={p} />
              <div>
                <strong>{p.name}</strong><br />
                Taille {item.size} · {p.price} TND
                <div className="qty">
                  <button aria-label="Moins" onClick={() => onQty(item, -1)}>−</button>
                  <span>{item.qty}</span>
                  <button aria-label="Plus" onClick={() => onQty(item, 1)}>+</button>
                </div>
              </div>
              <button className="txt" onClick={() => onRemove(item)}>Retirer</button>
            </div>
          );
        })}

        <Summary cart={cart} />

        <div className="actions">
          <a className="btn ghost" href="#produits">Continuer mes achats</a>
          <a className="btn" href="#commande">Passer la commande</a>
        </div>
      </div>
    </div>
  );
}
