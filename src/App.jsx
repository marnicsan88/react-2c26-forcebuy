import Layout from "./components/layout/Layout.jsx"
import Inicio from "./pages/Inicio.jsx"
import Gestion from "./pages/Gestion.jsx"
import ProductosListContainer from "./components/products/ProductosListContainer.jsx"
import DetalleProductoContainer from "./components/products/DetalleProductoContainer.jsx"
import Login from "./pages/Login.jsx"
import Registro from "./pages/Registro.jsx"
import Cart from "./pages/Cart.jsx"
import { Routes, Route } from 'react-router-dom';
import RutaProtegida from "./components/routes/RutaProtegida.jsx"
import "./App.css"


function App() {

  return (
    <Routes>
      <Route element={<Layout />} >
        <Route path="/" element={<Inicio />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/productos" element={<ProductosListContainer />} />
        <Route path="/productos/:id" element={<DetalleProductoContainer />} />
        <Route path="/gestion" 
          element={
            <RutaProtegida roles={['admin']}>
              <Gestion />
            </RutaProtegida>} />
        <Route path="/carrito" element={<Cart />} />
      </Route>
    </Routes>
  )
}

export default App
