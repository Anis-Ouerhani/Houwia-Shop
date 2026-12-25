import { cartTotals } from "../data/products.js";

export default function Summary({ cart }) {
  const t = cartTotals(cart);
  return (
    <div className="sum">
      <div><span>Sous-total</span><span>{t.sub} TND</span></div>
      <div><span>Livraison</span><span>{t.ship === 0 ? "Gratuite" : t.ship + " TND"}</span></div>
      <div className="tot"><span>Total</span><span>{t.total} TND</span></div>
    </div>
  );
}
