import CryptoCard from "./CryptoCard";

interface Crypto {
  id: string;
  name: string;
  symbol: string;
  price: number;
}

interface CryptoListProps {
  cryptos: Crypto[];
}

function CryptoList({ cryptos }: CryptoListProps) {
  return (
    <div className="crypto-grid">
      {cryptos.map((crypto) => (
        <CryptoCard
          key={crypto.id}
          id={crypto.id}
          name={crypto.name}
          symbol={crypto.symbol}
          price={crypto.price}
        />
      ))}
    </div>
  );
}

export default CryptoList;