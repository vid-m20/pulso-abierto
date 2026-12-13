export interface Crypto {
  id: string;
  name: string;
  symbol: string;
  price: number;
}

interface ApiResponse {
  [key: string]: {
    usd: number;
  };
}

const API_URL =
  "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd";

export async function fetchCryptos(): Promise<Crypto[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Error al obtener las cotizaciones");
  }

  const data: ApiResponse = await response.json();

  const coins = [
    { id: "bitcoin", name: "Bitcoin", symbol: "BTC" },
    { id: "ethereum", name: "Ethereum", symbol: "ETH" },
    { id: "solana", name: "Solana", symbol: "SOL" },
  ];

  return coins
    .filter((coin) => typeof data[coin.id]?.usd === "number")
    .map((coin) => ({
      ...coin,
      price: data[coin.id].usd,
    }));
}