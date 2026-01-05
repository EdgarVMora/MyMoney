import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
// 🟡 Importamos nuestro servicio nuevo
import { getMarketPrices } from '../services/cryptoApi';

export default function MarketTicker() {
  const [coins, setCoins] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 🟡 USE EFFECT: Se ejecuta al nacer el componente
  useEffect(() => {
    fetchPrices();
  }, []);

  const fetchPrices = async () => {
    const data = await getMarketPrices();
    setCoins(data);
    setLoading(false);
  };

  if (loading) {
    return (
      <View className="h-16 justify-center items-center">
        <ActivityIndicator size="small" color="#94a3b8" />
      </View>
    );
  }

  return (
    <View className="mb-6">
      <Text className="text-slate-500 font-bold mb-2 text-xs uppercase tracking-widest">
        Mercado en Vivo (USD)
      </Text>
      
      {/* Contenedor Horizontal con Scroll (por si agregas muchas monedas) */}
      <View className="flex-row justify-between space-x-2">
        {coins.map((coin) => (
          <View 
            key={coin.id} 
            className="bg-white p-3 rounded-xl border border-gray-100 flex-1 shadow-sm"
          >
            {/* Encabezado: Nombre y Simbolo */}
            <View className="flex-row items-center mb-1">
                {/* Usamos la imagen que nos da la API si quisieras, por ahora solo texto */}
                <Text className="font-bold text-slate-700 mr-1">{coin.symbol.toUpperCase()}</Text>
            </View>

            {/* Precio */}
            <Text className="text-base font-black text-slate-900">
              ${coin.current_price.toLocaleString()}
            </Text>

            {/* Cambio 24h (Verde si sube, Rojo si baja) */}
            <Text className={`text-xs font-bold ${
                coin.price_change_percentage_24h > 0 ? 'text-green-600' : 'text-red-500'
            }`}>
              {coin.price_change_percentage_24h > 0 ? '▲' : '▼'} 
              {coin.price_change_percentage_24h.toFixed(2)}%
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}