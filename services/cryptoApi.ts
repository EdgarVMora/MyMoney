// Definimos qué forma tiene la respuesta que esperamos (para que TypeScript nos ayude)
interface CoinData {
    id: string;
    symbol: string;
    name: string;
    current_price: number;
    price_change_percentage_24h: number;
  }
  
  export const getMarketPrices = async (): Promise<CoinData[]> => {
    try {
      // 1. La URL mágica: Pedimos bitcoin y ethereum en USD
      const response = await fetch(
        'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bitcoin,ethereum,solana&order=market_cap_desc'
      );
  
      // 2. Verificamos si la respuesta fue exitosa (Status 200 OK)
      if (!response.ok) {
        throw new Error('Error en la petición a CoinGecko');
      }
  
      // 3. Convertimos la respuesta cruda a JSON (Objetos de JS)
      const data = await response.json();
      return data;
  
    } catch (error) {
      console.error("Error fetching crypto prices:", error);
      return []; // Si falla, devolvemos un array vacío para que la app no explote
    }
  };