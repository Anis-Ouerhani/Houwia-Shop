import { useState } from "react";

// Affiche la photo du produit (public/images/...).
// Si le fichier est introuvable, on garde le fond de couleur.
export default function ProductImage({ product, children }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="sw" style={{ background: product.color }}>
      {!failed && (
        <img src={product.image} alt={product.name} onError={() => setFailed(true)} />
      )}
      {children}
    </div>
  );
}
