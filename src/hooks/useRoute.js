import { useEffect, useState } from "react";

// Routage minimal basé sur le hash de l'URL (#produits, #produit-3, ...)
const read = () => window.location.hash.replace("#", "") || "accueil";

export default function useRoute() {
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const onChange = () => {
      setRoute(read());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}
