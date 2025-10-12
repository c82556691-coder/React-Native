# 🛍️ Tienda Virtual - React Native

Una aplicación completa de e-commerce desarrollada en React Native con Expo, que incluye autenticación, catálogo de productos, carrito de compras y pasarela de pago simulada.

## ✨ Características Principales

### 🔐 Autenticación
- **Login y Registro** de usuarios
- Validación de formularios
- Persistencia de sesión con AsyncStorage
- Logout seguro

### 🛒 Catálogo de Productos
- Visualización de productos en grid
- **Búsqueda** por nombre de producto
- **Filtrado por categorías**
- Imágenes de productos
- Información detallada (precio, descripción)

### 🛍️ Carrito de Compras
- Agregar/eliminar productos
- **Modificar cantidades**
- Cálculo automático de totales
- Persistencia del carrito
- Notificaciones Toast al agregar productos

### 💳 Pasarela de Pago
- Formulario completo de checkout
- Datos de envío y facturación
- **Simulación de procesamiento de pago**
- Confirmación de compra exitosa
- **Mensaje de compra finalizada** con opciones

### 📱 Navegación Intuitiva
- Navegación por pestañas
- Stack navigation para flujos específicos
- Botones de "Seguir Comprando" y "Volver Atrás"

## 🚀 Instalación y Configuración

### Prerrequisitos
- Node.js (v16 o superior)
- Expo CLI
- Android Studio (para emulador Android)

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   cd MiApp
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Ejecutar la aplicación**
   ```bash
   npm start
   # o para Android específicamente
   npm run android
   ```

## 📦 Dependencias Principales

```json
{
  "@react-navigation/native": "^7.1.8",
  "@react-navigation/stack": "^7.4.0",
  "@react-navigation/bottom-tabs": "^7.4.0",
  "@react-native-async-storage/async-storage": "latest",
  "react-native-toast-message": "latest",
  "expo": "~54.0.13",
  "react": "19.1.0",
  "react-native": "0.81.4"
}
```

## 🏗️ Estructura del Proyecto

```
MiApp/
├── contexts/
│   ├── AuthContext.tsx      # Gestión de autenticación
│   └── CartContext.tsx      # Gestión del carrito
├── screens/
│   ├── LoginScreen.tsx      # Pantalla de login/registro
│   ├── ProductsScreen.tsx   # Catálogo de productos
│   ├── CartScreen.tsx       # Carrito de compras
│   ├── CheckoutScreen.tsx   # Proceso de pago
│   ├── OrdersScreen.tsx     # Historial de pedidos
│   └── ProfileScreen.tsx    # Perfil del usuario
├── navigation/
│   └── AppNavigator.tsx     # Configuración de navegación
├── data/
│   └── products.ts          # Datos de productos
└── app/
    └── _layout.tsx          # Layout principal
```

## 🎯 Funcionalidades Implementadas

### ✅ Sistema de Autenticación
- [x] Pantalla de login/registro combinada
- [x] Validación de campos (email, contraseña mínimo 6 caracteres)
- [x] Persistencia de sesión
- [x] Logout con confirmación

### ✅ Catálogo de Productos
- [x] 10 productos de ejemplo con imágenes
- [x] Categorías: Electrónicos, Computadoras, Audio, etc.
- [x] Búsqueda en tiempo real
- [x] Filtrado por categorías
- [x] Diseño responsive en grid

### ✅ Carrito de Compras
- [x] Agregar productos con notificación
- [x] Modificar cantidades (+/-)
- [x] Eliminar productos con confirmación
- [x] Cálculo automático de totales
- [x] Persistencia entre sesiones
- [x] Contador de productos en navegación

### ✅ Proceso de Pago
- [x] Formulario completo de checkout
- [x] Validación de todos los campos
- [x] Simulación de procesamiento (3 segundos)
- [x] **Mensaje de compra finalizada**
- [x] **Opciones: "Seguir Comprando" / "Ver Mis Pedidos"**
- [x] Limpieza automática del carrito tras compra exitosa

### ✅ Navegación y UX
- [x] Navegación por pestañas (Productos, Pedidos, Perfil)
- [x] Stack navigation para flujos específicos
- [x] Botones de navegación intuitivos
- [x] Confirmaciones para acciones importantes

## 🎨 Diseño y UI

- **Colores principales**: Azul (#007AFF), Blanco, Gris claro
- **Tipografía**: System fonts con diferentes pesos
- **Iconos**: Emojis para simplicidad y compatibilidad
- **Sombras y elevación**: Para profundidad visual
- **Diseño responsivo**: Adaptado para diferentes tamaños de pantalla

## 🔄 Flujo de Usuario Completo

1. **Inicio**: Usuario abre la app
2. **Autenticación**: Login o registro
3. **Exploración**: Navega por productos, filtra, busca
4. **Selección**: Agrega productos al carrito
5. **Revisión**: Ve el carrito, modifica cantidades
6. **Checkout**: Completa datos de envío y pago
7. **Confirmación**: Recibe mensaje de compra exitosa
8. **Continuación**: Puede seguir comprando o ver pedidos

## 🚀 Características Avanzadas

### Gestión de Estado
- Context API para autenticación y carrito
- Persistencia con AsyncStorage
- Estados de carga y error

### Validaciones
- Formularios con validación en tiempo real
- Mensajes de error específicos
- Confirmaciones para acciones críticas

### Experiencia de Usuario
- Notificaciones Toast
- Estados de carga
- Navegación intuitiva
- Diseño moderno y limpio

## 📱 Compatibilidad

- **Android**: Totalmente compatible
- **iOS**: Compatible (requiere ajustes menores)
- **Web**: Funcional con Expo Web

## 🔧 Personalización

Para personalizar la tienda:

1. **Productos**: Modifica `data/products.ts`
2. **Colores**: Actualiza los estilos en cada pantalla
3. **Logo**: Reemplaza los iconos en `assets/`
4. **Funcionalidades**: Extiende los contexts según necesidades

## 📞 Soporte

Para soporte técnico o preguntas:
- Email: support@tienda.com
- Documentación: Ver código comentado

---

**¡Tu tienda virtual está lista para usar! 🎉**

Disfruta de una experiencia de compra completa con autenticación segura, navegación intuitiva y proceso de pago simulado.