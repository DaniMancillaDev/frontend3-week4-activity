# 🛒 Proyecto TechStore - Frontend III

Bienvenido a la construcción de tu primer E-commerce interactivo (Single Page Application) utilizando React, React Router, Context API y la FakeStore API.

## 🚀 Paso 1: Instalación desde Cero

Abre tu terminal y ejecuta los siguientes comandos para inicializar el proyecto base con Vite:

```bash
# 1. Crear el proyecto (escribe 'y' si te pide confirmación)
npm create vite@latest techstore -- --template react

# 2. Entrar a la carpeta recién creada
cd techstore

# 3. Instalar las dependencias de Node.js
npm install

# 4. Instalar React Router para la navegación entre páginas
npm install react-router-dom
```

## 🧹 Paso 2: Limpieza del Proyecto

Vite nos entrega código de ejemplo que no necesitamos. Vamos a limpiar:
1. Elimina el archivo `src/App.css`.
2. Abre `src/index.css`, borra todo el código que trae por defecto y pega el CSS corporativo de la tienda.
3. Abre `src/App.jsx`, borra todo y déjalo temporalmente así:

```jsx
function App() {
  return <h1>TechStore en construcción</h1>
}
export default App;
```

## 📂 Paso 3: Estructura de Carpetas

Crea la siguiente arquitectura corporativa dentro de la carpeta `src/`:

```text
src/
 ├── components/       
 │    ├── Navbar.jsx      
 │    └── ProductCard.jsx 
 ├── context/
 │    └── CartContext.jsx
 ├── pages/            
 │    ├── Catalog.jsx         
 │    ├── ProductDetails.jsx  
 │    └── Cart.jsx    
```

*(Asegúrate de que cada archivo tenga la estructura básica de un componente de React exportado por defecto `export default ComponentName`)*.

## 🔗 Paso 4: Enrutamiento y Estado Global

1. Abre `src/main.jsx`. Asegúrate de importar tus estilos (`import './index.css'`) y envuelve tu `<App />` con el `<CartProvider>` y el `<BrowserRouter>`.
2. Ve a `src/App.jsx`, importa tus páginas y configura las `<Routes>`:
    * `/` -> `<Catalog />`
    * `/product/:id` -> `<ProductDetails />`
    * `/cart` -> `<Cart />`

## 🔌 Paso 5: Consumo de la API

En tu archivo `src/pages/Catalog.jsx`:
1. Crea los estados locales: `products`, `isLoading`, `error`.
2. Configura un `useEffect` con dependencias vacías `[]`.
3. Haz un `fetch` a `https://fakestoreapi.com/products`.
4. Utiliza el método `.map()` en tu JSX para iterar sobre `products` y renderizar múltiples componentes `<ProductCard />`.

## 🏃‍♂️ Paso 6: Ejecutar el Proyecto

Para levantar el servidor de desarrollo y ver tu tienda en vivo:

```bash
npm run dev
```
Abre `http://localhost:5173` en tu navegador para ver el resultado.