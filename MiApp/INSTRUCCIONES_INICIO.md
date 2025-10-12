# 🚀 Instrucciones de Inicio Rápido

## Para ejecutar la Tienda Virtual:

### 1. Abrir terminal en la carpeta MiApp
```bash
cd MiApp
```

### 2. Instalar dependencias (si no está hecho)
```bash
npm install
```

### 3. Iniciar la aplicación
```bash
npm start
```

### 4. Ejecutar en Android
- Presiona `a` en la terminal para abrir en Android
- O ejecuta: `npm run android`

## 🧪 Datos de Prueba

### Para Login/Registro:
- **Email**: cualquier email válido (ej: test@test.com)
- **Contraseña**: mínimo 6 caracteres (ej: 123456)
- **Nombre**: cualquier nombre (ej: Juan Pérez)

### Flujo de Prueba Completo:

1. **Registro/Login** con los datos de arriba
2. **Explorar productos** - hay 10 productos disponibles
3. **Filtrar por categorías** - prueba diferentes categorías
4. **Buscar productos** - escribe "iPhone" o "Samsung"
5. **Agregar al carrito** - verás notificaciones Toast
6. **Ver carrito** - botón en la esquina superior derecha
7. **Modificar cantidades** - usa los botones +/-
8. **Proceder al pago** - completa todos los campos
9. **Finalizar compra** - espera 3 segundos para la simulación
10. **¡Compra exitosa!** - elige seguir comprando o ver pedidos

## 🎯 Características Destacadas

- ✅ **Autenticación completa** con persistencia
- ✅ **Catálogo con búsqueda y filtros**
- ✅ **Carrito persistente** con notificaciones
- ✅ **Pasarela de pago simulada**
- ✅ **Mensaje de compra finalizada** con opciones de navegación
- ✅ **Navegación intuitiva** entre todas las pantallas

## 🛠️ Solución de Problemas

Si tienes problemas:

1. **Limpia caché**:
   ```bash
   npm start -- --clear
   ```

2. **Reinstala dependencias**:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Verifica que Expo CLI esté instalado**:
   ```bash
   npm install -g @expo/cli
   ```

¡Disfruta tu tienda virtual! 🛍️