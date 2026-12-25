export default function Thanks({ order }) {
  return (
    <div className="wrap page">
      <h1>Merci pour ta commande</h1>
      <div className="panel" style={{ maxWidth: 560 }}>
        <p>
          {order
            ? "Merci " + order.nom.split(" ")[0] + ", ta commande " + order.num + " est enregistrée."
            : "Ta commande est enregistrée."}
        </p>
        <p>Nous t’appellerons pour confirmer la livraison. Tu paieras à la réception du colis.</p>
        <a className="btn" href="#accueil">Retour à l’accueil</a>
      </div>
    </div>
  );
}
