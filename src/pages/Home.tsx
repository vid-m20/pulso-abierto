import { useState, useEffect } from "react";
import CryptoList from "../components/CryptoList";
import CryptoForm from "../components/CryptoForm";
import { fetchCryptos } from "../servicios/cryptoApi";
import type { Crypto } from "../servicios/cryptoApi";
import "../App.css";
import { useFavoritesStore } from "../store/favorites";

function Home() {
  const [cryptos, setCryptos] = useState<Crypto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [coin, setCoin] = useState("all");
  const [onlyFavorites, setOnlyFavorites] = useState(false);
const favorites = useFavoritesStore((state) => state.favorites);

  async function loadCryptos() {
    setLoading(true);
    setError("");

    try {
      const data = await fetchCryptos();
      setCryptos(data);
    } catch {
      setCryptos([]);
      setError("No se pudieron obtener las cotizaciones.");
    } finally {
      setLoading(false);
    }
  }

useEffect(() => {
  let active = true;

  fetchCryptos()
    .then((data) => {
      if (active) setCryptos(data);
    })
    .catch(() => {
      if (active) {
        setError("No se pudieron obtener las cotizaciones.");
      }
    })
    .finally(() => {
      if (active) setLoading(false);
    });

  return () => {
    active = false;
  };
}, []);

  function handleSearch(search: string, coin: string) {
    setSearch(search);
    setCoin(coin);
  }

 const filteredCryptos = cryptos.filter((crypto) => {
  const matchesSearch =
    crypto.name.toLowerCase().includes(search.toLowerCase()) ||
    crypto.symbol.toLowerCase().includes(search.toLowerCase());

  const matchesCoin =
    coin === "all" || crypto.id === coin;

  const matchesFavorite =
    !onlyFavorites || favorites.includes(crypto.id);

  return matchesSearch && matchesCoin && matchesFavorite;
});

  return (
    <>
      <header>
        <h1>Pulso Abierto</h1>
        <p>Mercado cripto</p>
      </header>

      <main>
        <section>
          <h2>El pulso de las criptomonedas</h2>
          <p>
            Consultá los precios de Bitcoin,
            Ethereum y Solana en dólares.
          </p>
        </section>

        <section>
          <h2>Cotizaciones</h2>

          <CryptoForm
            onSearch={handleSearch}
            loading={loading}
          />

          <button
            onClick={loadCryptos}
            disabled={loading}
          >
            {loading ? "Cargando..." : "Actualizar"}
          </button>

          <button
          onClick={() => setOnlyFavorites(!onlyFavorites)}
          aria-pressed={onlyFavorites}
          >
          {onlyFavorites ? "Ver todas" : "Solo favoritos"}
          </button>

          <button
            onClick={() => {
              setSearch("");
              setCoin("all");
              setOnlyFavorites(false);
            }}
            disabled={loading}
          >
            Mostrar todas
          </button>

          <div aria-live="polite">
            {loading && <p>Cargando cotizaciones...</p>}

            {error && (
              <div role="alert">
                <p>{error}</p>
                <button onClick={loadCryptos}>
                  Reintentar
                </button>
              </div>
            )}

            {!loading && !error &&
              filteredCryptos.length === 0 && (
                <p>No se encontraron criptomonedas.</p>
              )}
          </div>

          {!loading && !error && (
            <CryptoList cryptos={filteredCryptos} />
          )}
        </section>
      </main>

      <footer>
        <p>Pulso Abierto - Proyecto educativo</p>
      </footer>
    </>
  );
}

export default Home;