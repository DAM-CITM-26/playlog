//Importamos el provider de Bibloteca-Provider
import BibliotecaProvider from './context/BibliotecaProvider'

import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Tendencia from './pages/Tendencia'
import Catalogo from './pages/Catalogo'
import Biblioteca from './pages/Biblioteca'
import DetalleJuego from './pages/DetalleJuego'
import NoEncontrado from './pages/NoEncontrado'

//BibliotecaProvider envuelve todas las rutas: asi todas las pantallas pueden usar la biblioteca
export default function App() {
  return (
    <BibliotecaProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Tendencia />} />
          <Route path="catalogo" element={<Catalogo />} />
          <Route path="biblioteca" element={<Biblioteca />} />
          <Route path="juego/:id" element={<DetalleJuego />} />
          <Route path="*" element={<NoEncontrado />} />
        </Route>
      </Routes>
    </BibliotecaProvider>
  )
}