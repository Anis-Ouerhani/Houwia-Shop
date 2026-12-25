export default function Navbar({ route, cartCount }) {
  return (
    <nav>
      <div className="wrap">
        <a className="logo" href="#accueil">Houwia</a>
        <a className={"link" + (route === "accueil" ? " on" : "")} href="#accueil">Accueil</a>
        <a className={"link" + (route.startsWith("produit") ? " on" : "")} href="#produits">Produits</a>
        <a className={"link" + (route === "panier" ? " on" : "")} href="#panier">
          Panier<span className="count">{cartCount}</span>
        </a>
      </div>
    </nav>
  );
}
