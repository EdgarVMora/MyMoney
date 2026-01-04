import React from 'react';
import { Text, View } from 'react-native';

// Definimos qué datos necesita recibir esta tarjeta para funcionar
interface InvestmentCardProps {
  name: string;
  amount: number;
  roi: number; // Return on Investment (ej. 10%)
}

export default function InvestmentCard({ name, amount, roi }: InvestmentCardProps) {
  // Calculamos la ganancia mensual estimada simple (roi anual / 12)
  const monthlyGain = (amount * (roi / 100)) / 12;

  return (
    // Contenedor de la tarjeta: fondo blanco, bordes redondeados, sombra suave
    <View className="bg-white p-5 rounded-2xl mb-4 shadow-sm border border-gray-100">
      
      {/* Cabecera: Nombre y Porcentaje */}
      <View className="flex-row justify-between items-center mb-2">
        <Text className="text-lg font-bold text-slate-800">{name}</Text>
        <View className="bg-green-100 px-2 py-1 rounded-full">
          <Text className="text-green-700 text-xs font-bold">+{roi}% Anual</Text>
        </View>
      </View>

      {/* Cuerpo: Monto Principal */}
      <Text className="text-slate-500 text-sm">Monto Invertido</Text>
      <Text className="text-2xl font-bold text-slate-900 mb-4">
        ${amount.toLocaleString('en-US')}
      </Text>

      {/* Pie: Proyección Mensual (Separador visual arriba) */}
      <View className="border-t border-gray-100 pt-3 flex-row justify-between items-center">
        <Text className="text-slate-400 text-xs">Ganancia Est. Mensual</Text>
        <Text className="text-green-600 font-semibold">
          +${monthlyGain.toFixed(2)}
        </Text>
      </View>
    </View>
  );
}