# MyMoney 💰

Aplicación de finanzas personales desarrollada con React Native, Expo Go y NativeWind v4. Permite gestionar un portafolio de inversiones con operaciones CRUD completas, visualización de datos en tiempo real y persistencia local.

## 🚀 Tecnologías

- **React Native** - Framework para desarrollo móvil multiplataforma
- **Expo** - Plataforma y herramientas para React Native
- **Expo Router** - Sistema de navegación basado en archivos
- **NativeWind v4** - Tailwind CSS para React Native
- **TypeScript** - Tipado estático para JavaScript
- **AsyncStorage** - Persistencia de datos local
- **react-native-safe-area-context** - Manejo de áreas seguras en iOS y Android
- **react-native-gifted-charts** - Gráficos y visualizaciones de datos
- **CoinGecko API** - API para obtener precios de criptomonedas en tiempo real

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- [Node.js](https://nodejs.org/) (versión 18 o superior)
- [npm](https://www.npmjs.com/) o [yarn](https://yarnpkg.com/)
- [Expo Go](https://expo.dev/client) instalado en tu dispositivo móvil (iOS o Android)

## 🛠️ Instalación

### 1. Clonar e instalar dependencias

```bash
# Instalar dependencias
npm install
```

### 2. Iniciar el servidor de desarrollo

```bash
# Iniciar Expo
npx expo start
```

Luego, escanea el código QR con:
- **iOS**: Cámara nativa o app Expo Go
- **Android**: App Expo Go

## 📁 Configuración de NativeWind v4

Este proyecto está configurado con NativeWind v4 siguiendo la [documentación oficial](https://www.nativewind.dev/docs/getting-started/installation). Los siguientes archivos fueron creados/modificados para la integración:

### Archivos de Configuración Creados

- **`global.css`** - Archivo CSS con las directivas de Tailwind
- **`tailwind.config.js`** - Configuración de Tailwind CSS con el preset de NativeWind
- **`metro.config.js`** - Configuración de Metro bundler con NativeWind
- **`css.d.ts`** - Definiciones de tipos TypeScript para NativeWind

### Archivos Modificados

- **`babel.config.js`** - Configurado con el preset de NativeWind
- **`app/_layout.tsx`** - Importa el archivo `global.css` en el root layout
- **`app.json`** - Configurado para usar Metro bundler

## 💻 Funcionalidades Principales

### 🔄 Operaciones CRUD Completas

La aplicación implementa un sistema completo de gestión de datos (CRUD):

#### **Create (Crear)**
- Agregar nuevas inversiones mediante un formulario modal
- Validación de campos antes de guardar
- Generación automática de IDs únicos

#### **Read (Leer)**
- Carga automática de datos desde AsyncStorage al iniciar
- Visualización de todas las inversiones en tarjetas
- Cálculo automático de totales y estadísticas

#### **Update (Actualizar)**
- Edición de inversiones existentes
- Mismo formulario modal reutilizado para crear/editar
- Actualización automática de cálculos y visualizaciones

#### **Delete (Eliminar)**
- Eliminación de inversiones con confirmación
- Diálogo de alerta nativo para confirmar acción
- Actualización inmediata de la interfaz

### 🎨 Manejo de Interfaz

#### **Componentes Reutilizables**
- **`InvestmentCard`** - Tarjeta individual de inversión con acciones de editar/eliminar
- **`MarketTicker`** - Ticker de mercado con precios en tiempo real
- **`PortfolioChart`** - Gráfico de dona mostrando diversificación del portafolio

#### **Estados de UI**
- Pantalla de carga mientras se obtienen datos
- Estado vacío cuando no hay inversiones
- Modales para formularios de creación/edición
- Feedback visual con indicadores de carga

#### **Formularios**
- Validación de campos requeridos
- Teclados especializados (numéricos)
- Limpieza automática después de guardar
- Manejo de estados de edición vs creación

### 🌐 Integración con API

#### **Servicio de API**
- **`services/cryptoApi.ts`** - Servicio centralizado para peticiones HTTP
- Integración con CoinGecko API para precios de criptomonedas
- Manejo de errores y respuestas fallidas
- Tipado TypeScript para respuestas de API

#### **Características**
- Fetch de datos en tiempo real
- Manejo de estados de carga
- Fallback cuando la API no responde
- Actualización automática al montar componentes

## 📂 Estructura del Proyecto

```
MyMoney/
├── app/                          # Rutas de la aplicación (Expo Router)
│   ├── (tabs)/                  # Grupo de tabs
│   │   ├── index.tsx            # Pantalla principal (CRUD completo)
│   │   └── explore.tsx          # Pantalla de exploración
│   ├── _layout.tsx              # Layout raíz
│   └── modal.tsx                # Modal
├── components/                  # Componentes reutilizables
│   ├── InvestmentCard.tsx       # Tarjeta de inversión (CRUD actions)
│   ├── MarketTicker.tsx         # Ticker de mercado (API integration)
│   ├── PortafolioChart.tsx     # Gráfico de portafolio (Data visualization)
│   └── ui/                      # Componentes UI base
├── services/                    # Servicios y lógica de negocio
│   └── cryptoApi.ts            # Servicio de API para criptomonedas
├── constants/                   # Constantes y temas
├── hooks/                       # Custom hooks
├── global.css                   # Estilos globales de Tailwind
├── tailwind.config.js           # Configuración de Tailwind
├── metro.config.js              # Configuración de Metro
└── babel.config.js              # Configuración de Babel
```

## 🎯 Conceptos Implementados

### **Persistencia de Datos**
- Uso de AsyncStorage para guardar datos localmente
- Carga automática al iniciar la aplicación
- Guardado automático cuando cambian los datos
- Manejo de errores en operaciones de almacenamiento

### **Gestión de Estado**
- `useState` para estados locales del componente
- `useEffect` para efectos secundarios (carga/guardado)
- `useCallback` para optimización de funciones
- Estados de carga y edición

### **Manejo de Formularios**
- Estados controlados para inputs
- Validación antes de enviar
- Limpieza de formularios después de guardar
- Modo dual: creación y edición

### **Peticiones HTTP**
- Fetch API nativo de JavaScript
- Manejo de respuestas JSON
- Manejo de errores con try/catch
- Estados de carga durante peticiones

## 💡 Ejemplos de Uso

### Crear una Nueva Inversión

```tsx
// El usuario presiona el botón FAB (+)
// Se abre un modal con formulario
// Completa: nombre, monto, interés anual
// Al guardar, se valida y agrega al portafolio
// Los datos se guardan automáticamente en AsyncStorage
```

### Editar una Inversión Existente

```tsx
// El usuario presiona el ícono de lápiz en una tarjeta
// Se abre el mismo modal pero con datos prellenados
// Modifica los campos deseados
// Al guardar, actualiza la inversión existente
// Los cambios se reflejan inmediatamente
```

### Eliminar una Inversión

```tsx
// El usuario presiona el ícono de basura
// Se muestra un diálogo de confirmación
// Si confirma, se elimina del portafolio
// La interfaz se actualiza automáticamente
```

### Visualizar Datos en Tiempo Real

```tsx
// El componente MarketTicker se monta
// Hace una petición a CoinGecko API
// Muestra precios actuales de Bitcoin, Ethereum, Solana
// Actualiza automáticamente al cargar
```

## 🎨 Estilos con NativeWind

Puedes usar clases de Tailwind CSS directamente en tus componentes:

```tsx
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MyComponent() {
  return (
    <SafeAreaView className="flex-1 bg-slate-900">
      <View className="flex-1 items-center justify-center">
        <Text className="text-white text-4xl font-bold">
          Hola NativeWind! 👋
        </Text>
      </View>
    </SafeAreaView>
  );
}
```

### ⚠️ Importante: SafeAreaView

Este proyecto utiliza `SafeAreaView` de `react-native-safe-area-context` en lugar del `SafeAreaView` nativo de React Native. Esto es importante porque:

- ✅ Funciona correctamente en **iOS y Android**
- ✅ Respeta el notch, la barra de estado y las áreas seguras del sistema
- ✅ Es más confiable y consistente entre plataformas
- ✅ Es una dependencia requerida por NativeWind v4

**Uso correcto:**
```tsx
import { SafeAreaView } from 'react-native-safe-area-context';
```

## 📚 Recursos

- [Documentación de NativeWind](https://www.nativewind.dev/docs/getting-started/installation) - Guía oficial de instalación
- [Documentación de Expo](https://docs.expo.dev/) - Documentación completa de Expo
- [Documentación de React Native](https://reactnative.dev/) - Guía de React Native
- [Tailwind CSS](https://tailwindcss.com/docs) - Documentación de Tailwind CSS
- [AsyncStorage](https://react-native-async-storage.github.io/async-storage/) - Documentación de AsyncStorage
- [CoinGecko API](https://www.coingecko.com/en/api) - Documentación de la API de criptomonedas

## 🏗️ Arquitectura de la Aplicación

### **Flujo de Datos**

1. **Inicio de la App**
   - Carga datos desde AsyncStorage
   - Muestra pantalla de carga mientras obtiene datos
   - Renderiza interfaz con datos cargados

2. **Operaciones CRUD**
   - Usuario interactúa con la interfaz
   - Cambios se reflejan en el estado local
   - useEffect detecta cambios y guarda automáticamente
   - AsyncStorage persiste los datos

3. **Integración con API**
   - Componente MarketTicker se monta
   - Hace petición HTTP a CoinGecko API
   - Muestra datos en tiempo real
   - Maneja errores si la API falla

### **Patrones Utilizados**

- **Componentes Funcionales** - Todo el código usa funciones de React
- **Hooks Personalizados** - useCallback para optimización
- **Separación de Responsabilidades** - Servicios separados de componentes
- **Manejo de Errores** - Try/catch en operaciones asíncronas
- **Estados Controlados** - Formularios con estados controlados

## 🙏 Agradecimientos

Este proyecto fue posible gracias a la excelente documentación oficial de NativeWind. Para más detalles sobre la configuración, consulta la [guía de instalación oficial](https://www.nativewind.dev/docs/getting-started/installation).

## 📝 Licencia

Este proyecto es privado.
