import { useState } from "react";
import Summary from "../components/Summary.jsx";
import { CITIES, findProduct } from "../data/products.js";

export default function Checkout({ cart, onOrder }) {
  const [form, setForm] = useState({ nom: "", tel: "", adresse: "", ville: "" });
  const [errors, setErrors] = useState({});

  if (cart.length === 0) {
    return (
      <div className="wrap page empty">
        <h1>Ton panier est vide</h1>
        <a className="btn" href="#produits">Voir les produits</a>
      </div>
    );
  }

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  // Validation simple du formulaire
  const submit = () => {
    const e = {};
    if (form.nom.trim().length < 3) e.nom = "Entre ton nom complet.";
    if (!/^\d{8}$/.test(form.tel.replace(/\s/g, ""))) e.tel = "Le numéro doit avoir 8 chiffres.";
    if (form.adresse.trim().length < 5) e.adresse = "Entre ton adresse de livraison.";
    if (!form.ville) e.ville = "Choisis ta ville.";
    setErrors(e);
    if (Object.keys(e).length === 0) onOrder(form);
  };

  return (
    <div className="wrap page">
      <h1>Ta commande</h1>
      <div className="cols">
        <div className="panel">
          <strong>Informations de livraison</strong>

          <label htmlFor="nom">Nom complet</label>
          <input id="nom" value={form.nom} onChange={set("nom")} autoComplete="name" />
          {errors.nom && <p className="error">{errors.nom}</p>}

          <label htmlFor="tel">Téléphone</label>
          <input id="tel" inputMode="numeric" value={form.tel} onChange={set("tel")} autoComplete="tel" />
          {errors.tel && <p className="error">{errors.tel}</p>}

          <label htmlFor="adresse">Adresse</label>
          <input id="adresse" value={form.adresse} onChange={set("adresse")} autoComplete="street-address" />
          {errors.adresse && <p className="error">{errors.adresse}</p>}

          <label htmlFor="ville">Ville</label>
          <select id="ville" value={form.ville} onChange={set("ville")}>
            <option value="">Choisir…</option>
            {CITIES.map((v) => <option key={v}>{v}</option>)}
          </select>
          {errors.ville && <p className="error">{errors.ville}</p>}

          <p style={{ marginTop: 20 }}>Paiement à la livraison.</p>
          <button onClick={submit}>Confirmer la commande</button>
        </div>

        <div className="panel">
          <strong>Récapitulatif</strong>
          {cart.map((item) => {
            const p = findProduct(item.id);
            return (
              <div className="sum recap-line" key={item.id + item.size}>
                <div><span>{item.qty} × {p.name} ({item.size})</span><span>{p.price * item.qty} TND</span></div>
              </div>
            );
          })}
          <Summary cart={cart} />
        </div>
      </div>
    </div>
  );
}
