import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

// Definimos qué datos necesita recibir esta tarjeta para funcionar
interface InvestmentCardProps {
    id: number;
    name: string;
    amount: number;
    roi: number; // Return on Investment (ej. 10%)
    onDelete: (id: number) => void;
}

export default function InvestmentCard({ id, name, amount, roi, onDelete }: InvestmentCardProps) {
  // Calculamos la ganancia mensual estimada simple (roi anual / 12)
  const monthlyGain = (amount * (roi / 100)) / 12;

  return (
    <View className="bg-white p-5 rounded-2xl mb-4 shadow-sm border border-gray-100">
      
      <View className="flex-row justify-between items-start mb-2">
        {/* Contenedor del nombre y el ROI */}
        <View>
          <Text className="text-lg font-bold text-slate-800">{name}</Text>
          <View className="bg-green-100 self-start px-2 py-1 rounded-full mt-1">
            <Text className="text-green-700 text-xs font-bold">+{roi}% Anual</Text>
          </View>
        </View>

        {/* 3. Botón de Eliminar */}
        <TouchableOpacity 
          onPress={() => onDelete(id)} 
          className="p-2 -mr-2 -mt-2" // Márgenes negativos para ampliar el área táctil sin descuadrar
        >
          {/* Icono de basura en color rojo suave */}
          <Ionicons name="trash-outline" size={20} color="#ef4444" />
        </TouchableOpacity>
      </View>

      <Text className="text-slate-500 text-sm mt-2">Monto Invertido</Text>
      <Text className="text-2xl font-bold text-slate-900 mb-4">
        ${amount.toLocaleString('en-US')}
      </Text>

      <View className="border-t border-gray-100 pt-3 flex-row justify-between items-center">
        <Text className="text-slate-400 text-xs">Ganancia Est. Mensual</Text>
        <Text className="text-green-600 font-semibold">
          +${monthlyGain.toFixed(2)}
        </Text>
      </View>
    </View>
  );
}