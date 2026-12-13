import { useState } from "react";
import type { FormEvent } from "react";
import { z } from "zod";

const schema = z.object({
 search: z.string().trim().refine(
  (value) => value.length === 0 || value.length >= 2,
  "Ingresá al menos 2 caracteres."
),
  coin: z.enum(["all", "bitcoin", "ethereum", "solana"]),
});

interface CryptoFormProps {
  onSearch: (search: string, coin: string) => void;
  loading: boolean;
}

function CryptoForm({ onSearch, loading }: CryptoFormProps) {
  const [search, setSearch] = useState("");
  const [coin, setCoin] = useState("all");
  const [errors, setErrors] = useState<{
    search?: string;
    coin?: string;
  }>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (loading) return;

    const result = schema.safeParse({ search, coin });

    if (!result.success) {
      const fields = result.error.flatten().fieldErrors;

      setErrors({
        search: fields.search?.[0],
        coin: fields.coin?.[0] ? "Seleccioná una opción válida." : undefined,
      });

      return;
    }

    setErrors({});
    onSearch(result.data.search, result.data.coin);
  }

  return (
    <form className="crypto-form" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="search">Buscar criptomoneda</label>

        <input
          id="search"
          type="text"
          placeholder="Ejemplo: Bitcoin"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-invalid={!!errors.search}
          aria-describedby={errors.search ? "search-error" : undefined}
        />

        {errors.search && (
          <p id="search-error" role="alert">
            {errors.search}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="coin">Criptomoneda</label>

        <select
          id="coin"
          value={coin}
          onChange={(e) => setCoin(e.target.value)}
          aria-invalid={!!errors.coin}
          aria-describedby={errors.coin ? "coin-error" : undefined}
        >
          <option value="all">Todas</option>
          <option value="bitcoin">Bitcoin</option>
          <option value="ethereum">Ethereum</option>
          <option value="solana">Solana</option>
        </select>

        {errors.coin && (
          <p id="coin-error" role="alert">
            {errors.coin}
          </p>
        )}
      </div>

      <button type="submit" disabled={loading}>
        {loading ? "Cargando..." : "Buscar"}
      </button>
    </form>
  );
}

export default CryptoForm;