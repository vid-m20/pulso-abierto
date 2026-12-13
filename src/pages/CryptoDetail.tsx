import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchCryptos } from "../servicios/cryptoApi";
import type { Crypto } from "../servicios/cryptoApi";
import { useFavoritesStore } from "../store/favorites";

function CryptoDetail() {
  const { id } = useParams();

  const favorites = useFavoritesStore((state) => state.favorites);
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);
  const [crypto, setCrypto] = useState<Crypto | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    fetchCryptos()
      .then((data) => {
        if (active) {
          const result = data.find((item) => item.id === id);
          setCrypto(result ?? null);
        }
      })
      .catch(() => {
        if (active) {
          setError("No se pudo obtener la cotización.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  return (
    <main>
      <h1>Detalle de criptomoneda</h1>

      {loading && <p>Cargando...</p>}

      {error && <p role="alert">{error}</p>}

      {!loading && !error && !crypto && (
        <p>Criptomoneda no encontrada.</p>
      )}

      {!loading && !error && crypto && (
        <article>
          <h2>{crypto.name}</h2>
          <p>Símbolo: {crypto.symbol}</p>
          <p>Precio en USD: ${crypto.price.toFixed(2)}</p>
          <button
          onClick={() => toggleFavorite(crypto.id)}
          aria-pressed={favorites.includes(crypto.id)}
          >
          {favorites.includes(crypto.id)
          ? "★ Quitar favorito"
          : "☆ Agregar favorito"}
        </button>
        
        </article>
      )}

      <Link to="/">Volver al inicio</Link>
    </main>
  );
}

export default CryptoDetail;