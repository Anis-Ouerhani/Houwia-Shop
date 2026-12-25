# Houwia : boutique e-commerce

Projet universitaire : boutique en ligne de la marque de streetwear **Houwia** (hoodies, pantalons cargo, vestes, accessoires).

- **Interface (design)** : maquettes réalisées sur Figma → _colle ici le lien de ton fichier Figma_
- **Code** : React 18 + Vite

## Fonctionnalités

- Page d'accueil avec présentation de la marque et sélection de produits (bouton « Voir plus »)
- Page catalogue avec filtres par catégorie
- Une page par produit : description, choix de la taille, quantité
- Panier : modification des quantités, sous-total, frais de livraison (gratuite dès 300 TND)
- Formulaire de commande avec validation (nom, téléphone, adresse, ville), paiement à la livraison
- Page de confirmation avec numéro de commande
- Barre de navigation et pied de page
- Panier conservé dans le navigateur (localStorage), thème clair et sombre automatique

## Lancer le projet

Prérequis : [Node.js](https://nodejs.org) 18 ou plus.

```bash
npm install
npm run dev
```

Puis ouvrir l'adresse affichée dans le terminal (en général http://localhost:5173).

Pour générer la version de production : `npm run build`.

## Images des produits

Les photos se trouvent dans `public/images/`. Chaque produit est relié à son fichier dans `src/data/products.js` (champ `image`). Pour utiliser tes photos, remplace les fichiers en gardant le même nom :

| Produit | Fichier |
| --- | --- |
| Hoodie cargo | `hoodie-cargo.jpg` |
| Hoodie oversize | `hoodie-oversize.jpg` |
| Hoodie zippé | `hoodie-zippe.jpg` |
| Pantalon cargo | `pantalon-cargo.jpg` |
| Pantalon large | `pantalon-large.jpg` |
| Veste utilitaire | `veste-utilitaire.jpg` |
| Bonnet | `bonnet.jpg` |
| Sac bandoulière | `sac-bandouliere.jpg` |

Format conseillé : portrait 4:5 (800 × 1000 px). Si une image est absente, le site affiche un fond de couleur à la place.

## Structure

```
src/
├── App.jsx            état du panier et choix de la page
├── main.jsx           point d'entrée
├── index.css          styles
├── components/        Navbar, Footer, ProductCard, Summary
├── pages/             Home, Products, ProductPage, CartPage, Checkout, Thanks
├── data/products.js   produits et calcul des totaux
└── hooks/useRoute.js  navigation par hash (#produits, #produit-3...)
```

## Limites

Les produits sont écrits en dur dans `src/data/products.js` et les commandes ne sont pas envoyées à un serveur : le projet ne contient pas de backend.

## Captures d'écran

_Ajoute ici les captures de tes maquettes Figma et du site._

© 2026 Houwia. All rights reserved.
