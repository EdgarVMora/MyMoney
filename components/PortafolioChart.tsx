import React from 'react';
import { Text, View } from 'react-native';
import { PieChart } from "react-native-gifted-charts";

interface PortfolioChartProps {
  data: any[]; // Recibimos tu portfolio completo
}

// Una paleta de colores para asignar a tus inversiones automáticamente
const COLORS = ['#009FFF', '#93FCF8', '#BDB2FA', '#FFA5BA', '#ffe5ec'];

export default function PortfolioChart({ data }: PortfolioChartProps) {
  
  // Si no hay datos, no renderizamos nada (o podrías mostrar un placeholder)
  if (data.length === 0) return null;

  // 🟡 TRANSFORMACIÓN DE DATOS (Data Munging)
  // Convertimos tu array {name, amount} al formato que pide la librería {value, color}
  const pieData = data.map((item, index) => ({
    value: item.amount,
    color: COLORS[index % COLORS.length], // Asigna colores cíclicamente
    text: '', // No queremos texto dentro de la dona para que se vea limpio
  }));

  // Calculamos el total para mostrarlo en el centro (opcional)
  const total = data.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <View className="items-center justify-center py-6 bg-white rounded-3xl m-1 shadow-sm border border-gray-100 mb-6">
      <Text className="text-slate-500 font-bold mb-4">Diversificación</Text>
      
      <View className="flex-row items-center justify-center">
        {/* Gráfico de Dona */}
        <PieChart
          data={pieData}
          donut
          showGradient
          sectionAutoFocus
          radius={70} // Tamaño del círculo
          innerRadius={50} // Tamaño del hueco
          innerCircleColor={'#fff'}
          centerLabelComponent={() => {
            return (
              <View className="justify-center items-center">
                <Text className="text-xs text-gray-400">Total</Text>
                <Text className="text-lg font-bold text-slate-800">
                    ${(total / 1000).toFixed(1)}k
                </Text>
              </View>
            );
          }}
        />

        {/* Leyenda (Los puntitos de colores al lado) */}
        <View className="ml-8">
            {data.map((item, index) => (
                <View key={item.id} className="flex-row items-center mb-2">
                    <View 
                        style={{ backgroundColor: COLORS[index % COLORS.length] }} 
                        className="w-3 h-3 rounded-full mr-2" 
                    />
                    <Text className="text-slate-600 text-xs font-semibold">{item.name}</Text>
                </View>
            ))}
        </View>
      </View>
    </View>
  );
}