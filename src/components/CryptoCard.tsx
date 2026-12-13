import { Link } from "react-router-dom";
import { useFavoritesStore } from "../store/favorites";

interface CryptoCardProps {
  id: string;
  name: string;
  symbol: string;
  price: number;
}

function CryptoCard({ id, name, symbol, price }: CryptoCardProps) {
  const favorites = useFavoritesStore((state) => state.favorites);
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  const isFavorite = favorites.includes(id);

  return (
    <article className="crypto-card">
      <Link to={`/crypto/${id}`}>
        <h3>{name}</h3>
      </Link>

      <p>{symbol}</p>

      <strong>
        {price.toLocaleString("en-US", {
          style: "currency",
          currency: "USD",
        })}
      </strong>

      <button
        type="button"
        aria-pressed={isFavorite}
        onClick={() => toggleFavorite(id)}
      >
        {isFavorite ? "★ Quitar favorito" : "☆ Agregar favorito"}
      </button>
    </article>
  );
}

export default CryptoCard;