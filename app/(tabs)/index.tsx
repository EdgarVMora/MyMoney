import InvestmentCard from '@/components/InvestmentCard';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Modal, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import "../../global.css"; // Importante para NativeWind v4


const STORAGE_KEY = '@my_money_portafolio_v1';

export default function App() {
  // 1. ESTADO: Lista de inversiones. Usamos useState para poder agregar nuevas.
  const [portfolio, setPortfolio] = useState([
    { id: 1, name: 'S&P 500', amount: 50000, roi: 10 },
    { id: 2, name: 'Cetes Directo', amount: 25000, roi: 11.5 },
  ]);

  // 2. ESTADO: Controla si la ventana de "Agregar" se ve o no.
  const [modalVisible, setModalVisible] = useState(false);

  // 3. ESTADO: Formularios temporales. Aquí guardamos lo que el usuario escribe.
  const [newName, setNewName] = useState('');
  const [newAmount, setNewAmount] = useState('');
  const [newRoi, setNewRoi] = useState('');

  const [loading, setLoading] = useState(true);

  // Función para cargar datos desde AsyncStorage
  const loadData = useCallback(async () => {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
      if (jsonValue != null) {
        // Si hay datos guardados, los cargamos
        const savedPortfolio = JSON.parse(jsonValue);
        setPortfolio(savedPortfolio);
      }
      // Si no hay datos, mantenemos los valores iniciales del useState
    } catch (error) {
      console.error('Error al cargar datos:', error);
      // Si hay error, mantenemos los valores iniciales
    } finally {
      // Siempre marcamos loading como false cuando termine
      setLoading(false);
    }
  }, []);

  // Función para guardar datos en AsyncStorage
  const saveData = useCallback(async (dataToSave: typeof portfolio) => {
    try {
      const jsonValue = JSON.stringify(dataToSave);
      await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
    } catch (error) {
      console.error('Error al guardar datos:', error);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    // Si estamos cargando todavía, no guardamos (para no sobrescribir con vacío)
    if (!loading) {
      saveData(portfolio);
    }
  }, [portfolio, loading, saveData]);

  // 4. LÓGICA: Función para guardar la nueva inversión
  const handleAddInvestment = () => {
    // Validacion simple: si algo está vacío, soltamos una alerta nativa
    if (!newName || !newAmount || !newRoi) {
      Alert.alert("Error", "Por favor llena todos los campos");
      return;
    }

    const newInvestment = {
      id: Date.now(), // Usamos la hora como ID único temporal
      name: newName,
      amount: parseFloat(newAmount), // Convertimos texto a número
      roi: parseFloat(newRoi),
    };

    // Actualizamos la lista: Todo lo anterior (...) + lo nuevo
    setPortfolio([...portfolio, newInvestment]);

    // Limpiamos los inputs y cerramos el modal
    setNewName('');
    setNewAmount('');
    setNewRoi('');
    setModalVisible(false);
  };

  const totalInvested = portfolio.reduce((acc, item) => acc + item.amount, 0);

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-slate-50">
        <ActivityIndicator size="large" color="#000" />
        <Text className="text-slate-500 mt-2">Cargando tus millones...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView className="px-5 pt-10">
        <View className="mb-8">
          <Text className="text-slate-400 text-lg">Balance Total</Text>
          <Text className="text-4xl font-black text-slate-900">
            ${totalInvested.toLocaleString('en-US')}
          </Text>
        </View>

        <Text className="text-xl font-bold text-slate-800 mb-4">Mis Activos</Text>

        {/* Renderizado dinámico basado en el Estado 'portfolio' */}
        {portfolio.map((item) => (
          <InvestmentCard 
            key={item.id}
            name={item.name}
            amount={item.amount}
            roi={item.roi}
          />
        ))}

        <View className="h-20" />
      </ScrollView>

      {/* --- BOTÓN FLOTANTE (FAB) --- */}
      {/* absolute: Lo saca del flujo normal. bottom-10 right-5: Lo pega a la esquina */}
      <TouchableOpacity 
        onPress={() => setModalVisible(true)}
        className="absolute bottom-10 right-5 bg-black w-16 h-16 rounded-full items-center justify-center shadow-lg"
      >
        {/* El signo de más (+) hecho texto simple */}
        <Text className="text-white text-3xl font-light">+</Text>
      </TouchableOpacity>

      {/* --- MODAL (FORMULARIO) --- */}
      <Modal
        animationType="slide" // Sube desde abajo como una tarjeta nativa
        transparent={true}    // Permite ver el fondo borroso o dimmed
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)} // Botón "atrás" en Android
      >
        {/* Fondo semitransparente para enfocar la atención */}
        <View className="flex-1 justify-end bg-black/50">
          
          {/* Contenedor Blanco del Formulario */}
          <View className="bg-white rounded-t-3xl p-6 h-[60%]">
            <Text className="text-xl font-bold mb-6 text-center">Nueva Inversión</Text>

            {/* INPUT: Nombre */}
            <Text className="mb-2 font-semibold text-slate-600">Nombre del activo</Text>
            <TextInput 
              className="bg-slate-100 p-4 rounded-xl mb-4 text-lg"
              placeholder="Ej. Tesla, Bonos..."
              value={newName}
              onChangeText={setNewName} // En React Native es onChangeText, no onChange
            />

            {/* INPUT: Monto */}
            <Text className="mb-2 font-semibold text-slate-600">Monto Invertido ($)</Text>
            <TextInput 
              className="bg-slate-100 p-4 rounded-xl mb-4 text-lg"
              placeholder="0.00"
              keyboardType="numeric" // Teclado solo números
              value={newAmount}
              onChangeText={setNewAmount}
            />

            {/* INPUT: ROI */}
            <Text className="mb-2 font-semibold text-slate-600">Interés Anual (%)</Text>
            <TextInput 
              className="bg-slate-100 p-4 rounded-xl mb-6 text-lg"
              placeholder="Ej. 10"
              keyboardType="numeric"
              value={newRoi}
              onChangeText={setNewRoi}
            />

            {/* Botón Guardar */}
            <TouchableOpacity 
              onPress={handleAddInvestment}
              className="bg-black p-4 rounded-xl items-center mb-3"
            >
              <Text className="text-white font-bold text-lg">Guardar Inversión</Text>
            </TouchableOpacity>

            {/* Botón Cancelar */}
            <TouchableOpacity 
              onPress={() => setModalVisible(false)}
              className="p-3 items-center"
            >
              <Text className="text-slate-500 font-semibold">Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <StatusBar style="dark" />
    </SafeAreaView>
  );
}
