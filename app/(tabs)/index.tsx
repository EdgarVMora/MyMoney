// ============================================================================
// IMPORTS
// ============================================================================
import InvestmentCard from '@/components/InvestmentCard';
import MarketTicker from '@/components/MarketTicker';
import PortfolioChart from '@/components/PortafolioChart';
import { getMarketPrices } from '@/services/cryptoApi';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Modal, RefreshControl, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import "../../global.css"; // Importante para NativeWind v4

// ============================================================================
// CONSTANTES
// ============================================================================
const STORAGE_KEY = '@my_money_portafolio_v1';

// ============================================================================
// COMPONENTE PRINCIPAL
// ============================================================================
export default function App() {
  // ========================================================================
  // ESTADOS
  // ========================================================================
  
  // Estado principal: Lista de inversiones del portafolio
  const [portfolio, setPortfolio] = useState<any[]>([]);
  
  // Estado: Controla la visibilidad del modal de agregar inversión
  const [modalVisible, setModalVisible] = useState(false);
  
  // Estados: Valores temporales del formulario de nueva inversión
  const [newName, setNewName] = useState('');
  const [newAmount, setNewAmount] = useState('');
  const [newRoi, setNewRoi] = useState('');
  
  // Estado: Indica si los datos están cargando desde AsyncStorage
  const [loading, setLoading] = useState(true);

  //Estado: Indica si se está editando una inversión
  const [editingId, setEditingId] = useState<number | null>(null);

  // Estados para manejar el Mercado (Crypto)
  const [coins, setCoins] = useState<any[]>([]);
  const [refreshing, setRefreshing] = useState(false); 
  // ========================================================================
  // FUNCIONES DE PERSISTENCIA (AsyncStorage)
  // ========================================================================
  
  /**
   * Carga los datos del portafolio desde AsyncStorage al iniciar la app
   * Si no hay datos guardados, mantiene el array vacío inicial
   */
  const loadLocalPortfolio = useCallback(async () => {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
      if (jsonValue != null) {
        const savedPortfolio = JSON.parse(jsonValue);
        setPortfolio(savedPortfolio);
      }
    } catch (error) {
      console.error('Error al cargar datos:', error);
    } finally {
      setLoading(false); // Siempre marcamos loading como false cuando termine
    }
  }, []);

  const fetchAllData = async () => {
    // 1. Cargamos Portfolio (Local)
    await loadLocalPortfolio();
    // 2. Cargamos Precios (API)
    const marketData = await getMarketPrices();
    setCoins(marketData);
  };

  /**
   * Guarda el portafolio actual en AsyncStorage
   * Se ejecuta automáticamente cuando el portafolio cambia
   */
  const saveData = useCallback(async (dataToSave: typeof portfolio) => {
    try {
      const jsonValue = JSON.stringify(dataToSave);
      await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
    } catch (error) {
      console.error('Error al guardar datos:', error);
    }
  }, []);

  // ========================================================================
  // EFFECTS (useEffect)
  // ========================================================================
  
  // Effect: Carga los datos al montar el componente (solo una vez)
  useEffect(() => {
    fetchAllData();
  }, []);

  // Effect: Guarda automáticamente cuando el portafolio cambia
  // Solo guarda si ya terminó de cargar (evita sobrescribir con datos vacíos)
  useEffect(() => {
    if (!loading) {
      saveData(portfolio);
    }
  }, [portfolio, loading, saveData]);

  // ========================================================================
  // FUNCIONES DE MANEJO DE EVENTOS
  // ========================================================================
  
  const onRefresh = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setRefreshing(true); // Activa el spinner nativo
    await fetchAllData(); // Espera a que bajen los datos nuevos
    setRefreshing(false); // Apaga el spinner
  };
  
  /**
   * Maneja la adición de una nueva inversión al portafolio
   * Valida que todos los campos estén llenos antes de agregar
   */
  const handleAddInvestment = () => {
    // Validación: Verifica que todos los campos estén llenos
    if (!newName || !newAmount || !newRoi) {
      Alert.alert("Error", "Por favor llena todos los campos");
      return;
    }

    // Crea el nuevo objeto de inversión
    const newInvestment = {
      id: Date.now(), // ID único basado en timestamp
      name: newName,
      amount: parseFloat(newAmount), // Convierte string a número
      roi: parseFloat(newRoi),
    };

    if (editingId) {
      // MODO EDICIÓN: Buscamos y actualizamos
      const updatedPortfolio = portfolio.map((item) => {
        if (item.id === editingId) {
          return {
            ...item,
            name: newName,
            amount: parseFloat(newAmount),
            roi: parseFloat(newRoi),
          };
        }
        return item; // Los demás se quedan igual
      });
      setPortfolio(updatedPortfolio);
    } else {
      setPortfolio([...portfolio, newInvestment]);
    }

    // Limpia el formulario y cierra el modal
    setNewName('');
    setNewAmount('');
    setNewRoi('');
    setModalVisible(false);
  };

  /**
   * Maneja la eliminación de una inversión del portafolio
   * Muestra un diálogo de confirmación antes de eliminar
   */
  const handleDelete = (id: number) => {
    Alert.alert(
      "Eliminar Inversión",
      "¿Estás seguro de que quieres eliminar este activo?",
      [
        {
          text: "Cancelar",
          style: "cancel"
        },
        { 
          text: "Eliminar", 
          style: "destructive", // Estilo destructivo (rojo en iOS)
          onPress: () => {
            // Filtra el array: mantiene todos los items EXCEPTO el que tiene este ID
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            const updatedPortfolio = portfolio.filter(item => item.id !== id);
            setPortfolio(updatedPortfolio);
          }
        }
      ]
    );
  };

  // Función para abrir el modal
  const handleOpenModal = (itemToEdit?: any) => {
    if (itemToEdit) {
      // MODO EDICIÓN: Llenamos los inputs con los datos de la tarjeta
      setEditingId(itemToEdit.id);
      setNewName(itemToEdit.name);
      setNewAmount(itemToEdit.amount.toString());
      setNewRoi(itemToEdit.roi.toString());
    } else {
      // MODO CREACIÓN: Limpiamos todo
      setEditingId(null);
      setNewName('');
      setNewAmount('');
      setNewRoi('');
    }
    setModalVisible(true);
  };

  // ========================================================================
  // CÁLCULOS DERIVADOS
  // ========================================================================
  
  // Calcula el total invertido sumando todos los montos del portafolio
  const totalInvested = portfolio.reduce((acc, item) => acc + item.amount, 0);

  // Calcula el ingreso pasivo mensual total
  // Fórmula: Para cada inversión: (monto * ROI anual) / 12 meses
  const totalMonthlyReturn = portfolio.reduce((acc, item) => {
    const monthlyReturn = (item.amount * item.roi) / 100 / 12;
    return acc + monthlyReturn;
  }, 0);

  // ========================================================================
  // RENDER CONDICIONAL: Pantalla de carga
  // ========================================================================
  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-slate-50">
        <ActivityIndicator size="large" color="#000" />
        <Text className="text-slate-500 mt-2">Cargando tus millones...</Text>
      </View>
    );
  }

  // ========================================================================
  // RENDER PRINCIPAL
  // ========================================================================
  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      {/* ================================================================
          CONTENIDO PRINCIPAL (ScrollView)
          ================================================================ */}
      <ScrollView className="px-5 pt-6"
      
      // 🟡 NUEVO: Aquí activamos la magia del Pull-to-Refresh
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#000" />
        }
      >
        
        {/* 🟡 MODIFICADO: Ahora le pasamos los datos desde el padre */}
        <MarketTicker coins={coins} loading={refreshing && coins.length === 0} />
        
        {/* Encabezado: Balance Total y Resumen Mensual */}
        <View className="mb-8 mt-4">
          <Text className="text-slate-500 text-lg mb-1">Balance Total</Text>
          <Text className="text-4xl font-black text-slate-900 mb-4">
            ${totalInvested.toLocaleString('en-US')}
          </Text>

          {/* Tarjeta de Resumen: Ingreso Pasivo Mensual */}
          <View className="bg-slate-900 p-4 rounded-xl flex-row justify-between items-center shadow-lg shadow-blue-900/20">
            <View>
              <Text className="text-slate-400 text-xs font-medium uppercase tracking-wider">
                Ingreso Pasivo Mensual
              </Text>
              <Text className="text-white text-xl font-bold mt-1">
                +${totalMonthlyReturn.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </Text>
            </View>
          </View>
        </View>

        {portfolio.length > 0 && (
          <PortfolioChart data={portfolio} />
        )}

        {/* Título de Sección: Mis Activos */}
        <Text className="text-xl font-bold text-slate-800 mb-4">Mis Activos</Text>

        {/* Lista de Inversiones o Estado Vacío */}
        {portfolio.length === 0 ? (
          // Estado vacío: Muestra mensaje cuando no hay inversiones
          <View className="items-center py-10 opacity-50">
            <Text className="text-4xl mb-2">💸</Text>
            <Text className="text-slate-500 text-center">
              No tienes inversiones.{'\n'}Agrega una para empezar.
            </Text>
          </View>
        ) : (
          // Lista de inversiones: Renderiza cada InvestmentCard
          portfolio.map((item) => (
            <InvestmentCard 
              key={item.id}
              id={item.id}
              name={item.name}
              amount={item.amount}
              roi={item.roi}
              onDelete={handleDelete}
              onEdit={handleOpenModal}
            />
          ))
        )}

        {/* Espaciado al final para que el scroll no se corte */}
        <View className="h-28" />
      </ScrollView>

      {/* ================================================================
          BOTÓN FLOTANTE (FAB - Floating Action Button)
          ================================================================ */}
      <TouchableOpacity 
        onPress={() => handleOpenModal()}
        className="absolute bottom-10 right-5 bg-black w-16 h-16 rounded-full items-center justify-center shadow-lg shadow-slate-900/30 active:scale-95 transition-transform"
      >
        <Text className="text-white text-3xl font-light">+</Text>
      </TouchableOpacity>

      {/* ================================================================
          MODAL: Formulario para Agregar Nueva Inversión
          ================================================================ */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        {/* Fondo semitransparente */}
        <View className="flex-1 justify-end bg-black/50">
          {/* Contenedor del formulario */}
          <View className="bg-white rounded-t-3xl p-6 h-[65%]">
            {/* Header del modal: Título y botón de cerrar */}
            <Text className="text-xl font-bold mb-6 text-center">
              {editingId ? 'Editar Inversión' : 'Nueva Inversión'} 🟡
            </Text>
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text className="text-slate-400 text-lg">✕</Text>
            </TouchableOpacity>

            {/* Campo: Nombre del activo */}
            <Text className="mb-2 font-semibold text-slate-600">Nombre del activo</Text>
            <TextInput 
              className="bg-slate-100 p-4 rounded-xl mb-4 text-lg border border-transparent focus:border-slate-300"
              placeholder="Ej. Tesla, Cetes..."
              placeholderTextColor="#94a3b8"
              value={newName}
              onChangeText={setNewName}
            />

            {/* Campos en fila: Monto e Interés */}
            <View className="flex-row space-x-4">
              {/* Campo: Monto invertido */}
              <View className="flex-1">
                <Text className="mb-2 font-semibold text-slate-600">Monto ($)</Text>
                <TextInput 
                  className="bg-slate-100 p-4 rounded-xl mb-4 text-lg"
                  placeholder="0.00"
                  keyboardType="numeric"
                  value={newAmount}
                  onChangeText={setNewAmount}
                />
              </View>
              {/* Campo: Interés anual */}
              <View className="flex-1">
                <Text className="mb-2 font-semibold text-slate-600">Interés (%)</Text>
                <TextInput 
                  className="bg-slate-100 p-4 rounded-xl mb-4 text-lg"
                  placeholder="10"
                  keyboardType="numeric"
                  value={newRoi}
                  onChangeText={setNewRoi}
                />
              </View>
            </View>

            {/* Botón: Guardar inversión */}
            <TouchableOpacity 
              onPress={handleAddInvestment}
              className="bg-black p-4 rounded-xl items-center mt-4 shadow-lg shadow-slate-900/20"
            >
              <Text className="text-white font-bold text-lg">
                {editingId ? 'Actualizar' : 'Guardar Inversión'} 🟡
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* StatusBar: Barra de estado del sistema */}
      <StatusBar style="dark" />
    </SafeAreaView>
  );
}
