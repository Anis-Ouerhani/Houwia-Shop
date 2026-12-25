// Données des produits (écrites en dur : pas de base de données)
// Le champ « image » pointe vers un fichier du dossier public/images/
// Remplace chaque fichier par ta photo en gardant EXACTEMENT le même nom.
export const PRODUCTS = [
  { id: 1, image: "/images/hoodie-cargo.jpg", name: "Hoodie cargo", cat: "Hoodies", price: 129, color: "#5b6340", sizes: ["S", "M", "L", "XL"], desc: "Un hoodie épais avec deux poches cargo zippées sur la manche. Coton brossé, coupe ample, capuche doublée." },
  { id: 2, image: "/images/hoodie-oversize.jpg", name: "Hoodie oversize", cat: "Hoodies", price: 119, color: "#2b2e29", sizes: ["S", "M", "L", "XL"], desc: "La coupe la plus large de la collection. Épaules tombantes, poche kangourou profonde, finition sans logo." },
  { id: 3, image: "/images/hoodie-zippe.jpg", name: "Hoodie zippé", cat: "Hoodies", price: 139, color: "#7a6a52", sizes: ["S", "M", "L", "XL"], desc: "Zip intégral en métal, col montant et deux poches latérales. Se porte ouvert ou fermé jusqu’au menton." },
  { id: 4, image: "/images/pantalon-cargo.jpg", name: "Pantalon cargo", cat: "Pantalons", price: 149, color: "#8a7f68", sizes: ["38", "40", "42", "44"], desc: "Six poches, taille élastiquée et chevilles ajustables. Une toile solide qui s’assouplit avec le temps." },
  { id: 5, image: "/images/pantalon-large.jpg", name: "Pantalon large", cat: "Pantalons", price: 139, color: "#3b4237", sizes: ["38", "40", "42", "44"], desc: "Jambe droite et ample, taille haute, passants de ceinture renforcés. Le basique qui va avec tout." },
  { id: 6, image: "/images/veste-utilitaire.jpg", name: "Veste utilitaire", cat: "Vestes", price: 189, color: "#6e5a43", sizes: ["S", "M", "L", "XL"], desc: "Quatre poches plaquées, boutons pression et col large. Assez épaisse pour l’hiver, assez légère pour la mi-saison." },
  { id: 7, image: "/images/bonnet.jpg", name: "Bonnet", cat: "Accessoires", price: 39, color: "#e8541e", sizes: ["Unique"], desc: "Maille côtelée, doublé polaire. Orange pour qu’on te repère de loin." },
  { id: 8, image: "/images/sac-bandouliere.jpg", name: "Sac bandoulière", cat: "Accessoires", price: 59, color: "#9aa08c", sizes: ["Unique"], desc: "Toile enduite, deux compartiments zippés et sangle réglable. Pour le téléphone, les clés et le reste." },
];

export const CATEGORIES = ["Tous", "Hoodies", "Pantalons", "Vestes", "Accessoires"];
export const FREE_SHIPPING_FROM = 300;
export const SHIPPING_COST = 8;
export const CITIES = ["Tunis", "Ariana", "Ben Arous", "Manouba", "Nabeul", "Hammamet", "Sousse", "Monastir", "Sfax", "Bizerte", "Gabès", "Autre"];

export const findProduct = (id) => PRODUCTS.find((p) => p.id === id);

// Calcule sous-total, livraison et total d'un panier
export function cartTotals(cart) {
  const sub = cart.reduce((s, i) => s + findProduct(i.id).price * i.qty, 0);
  const ship = sub === 0 || sub >= FREE_SHIPPING_FROM ? 0 : SHIPPING_COST;
  return { sub, ship, total: sub + ship };
}
