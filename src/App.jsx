import { useEffect, useState } from "react";
import useRoute from "./hooks/useRoute.js";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Products from "./pages/Products.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import CartPage from "./pages/CartPage.jsx";
import Checkout from "./pages/Checkout.jsx";
import Thanks from "./pages/Thanks.jsx";

export default function App() {
  const route = useRoute();

  // Le panier est sauvegardé dans le navigateur (localStorage)
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("houwia-cart")) || [];
    } catch {
      return [];
    }
  });
  const [order, setOrder] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem("houwia-cart", JSON.stringify(cart));
    } catch {
      /* stockage indisponible : on ignore */
    }
  }, [cart]);

  const addToCart = (id, size, qty) => {
    const found = cart.find((i) => i.id === id && i.size === size);
    setCart(
      found
        ? cart.map((i) => (i === found ? { ...i, qty: i.qty + qty } : i))
        : [...cart, { id, size, qty }]
    );
  };
  const changeQty = (item, delta) =>
    setCart(cart.map((i) => (i === item ? { ...i, qty: Math.max(1, i.qty + delta) } : i)));
  const removeItem = (item) => setCart(cart.filter((i) => i !== item));
  const placeOrder = (form) => {
    setOrder({ nom: form.nom, num: "HW-" + Math.floor(1000 + Math.random() * 9000) });
    setCart([]);
    window.location.hash = "merci";
  };

  let page;
  if (route === "produits") page = <Products />;
  else if (route.startsWith("produit-")) page = <ProductPage id={Number(route.slice(8))} onAdd={addToCart} />;
  else if (route === "panier") page = <CartPage cart={cart} onQty={changeQty} onRemove={removeItem} />;
  else if (route === "commande") page = <Checkout cart={cart} onOrder={placeOrder} />;
  else if (route === "merci") page = <Thanks order={order} />;
  else page = <Home />;

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <>
      <Navbar route={route} cartCount={cartCount} />
      <main>{page}</main>
      <Footer />
    </>
  );
}
