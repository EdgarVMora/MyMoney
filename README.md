# MyMoney 💰

Aplicación de finanzas personales desarrollada con React Native, Expo Go y NativeWind v4.

## 🚀 Tecnologías

- **React Native** - Framework para desarrollo móvil multiplataforma
- **Expo** - Plataforma y herramientas para React Native
- **Expo Router** - Sistema de navegación basado en archivos
- **NativeWind v4** - Tailwind CSS para React Native
- **TypeScript** - Tipado estático para JavaScript
- **react-native-safe-area-context** - Manejo de áreas seguras en iOS y Android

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

- **`app.json`** - Configurado para usar Metro bundler:
  ```json
  "web": {
    "bundler": "metro"
  }
  ```

## 💻 Uso

### Desarrollo

```bash
# Iniciar en modo desarrollo
npm start

# Iniciar en Android
npm run android

# Iniciar en iOS
npm run ios

# Iniciar en Web
npm run web
```

### Estructura del Proyecto

```
MyMoney/
├── app/                    # Rutas de la aplicación (Expo Router)
│   ├── (tabs)/            # Grupo de tabs
│   │   ├── index.tsx      # Pantalla principal
│   │   └── explore.tsx    # Pantalla de exploración
│   ├── _layout.tsx        # Layout raíz
│   └── modal.tsx          # Modal
├── components/            # Componentes reutilizables
├── constants/             # Constantes y temas
├── hooks/                 # Custom hooks
├── global.css            # Estilos globales de Tailwind
├── tailwind.config.js     # Configuración de Tailwind
├── metro.config.js        # Configuración de Metro
└── babel.config.js        # Configuración de Babel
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

## 🙏 Agradecimientos

Este proyecto fue posible gracias a la excelente documentación oficial de NativeWind. Para más detalles sobre la configuración, consulta la [guía de instalación oficial](https://www.nativewind.dev/docs/getting-started/installation).

## 📝 Licencia

Este proyecto es privado.
