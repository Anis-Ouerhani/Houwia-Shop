import ProductCard from "../components/ProductCard.jsx";
import { PRODUCTS, FREE_SHIPPING_FROM } from "../data/products.js";

export default function Home() {
  return (
    <>
      <div className="wrap hero">
        <h1>Houwia</h1>
        <p>Streetwear cargo pensé pour bouger, coupé pour durer.</p>
        <div className="row">
          <a className="btn" href="#produits">Découvrir la collection</a>
          <a className="btn ghost" href="#panier">Mon panier</a>
        </div>
      </div>

      <div className="strip">
        <div className="wrap">
          <span>Paiement à la livraison</span>
          <span>Livraison dans toute la Tunisie</span>
          <span>Gratuite dès {FREE_SHIPPING_FROM} TND</span>
        </div>
      </div>

      <div className="wrap">
        <h2 className="sec">Sélection du moment</h2>
        <div className="grid">
          {PRODUCTS.slice(0, 4).map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
        <div className="more"><a className="btn ghost" href="#produits">Voir plus</a></div>

        <div className="story">
          <div className="big">Houwia,<br />c’est <span className="ar">هوية</span></div>
          <p>
            En dialecte tunisien, le mot veut dire identité. Nos pièces sont faites pour que chacun
            s’habille à sa façon : des coupes amples, des poches partout et des couleurs de terrain.
          </p>
        </div>
      </div>
    </>
  );
}
