
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Tendencia from './pages/Tendencia'
import Biblioteca from './pages/Biblioteca'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Tendencia />} />
        <Route path="catalogo" element={<Catalogo />} />
        <Route path="biblioteca" element={<Biblioteca />} />
        <Route path="juego/:id" element={<DetalleJuego />} />
        <Route path="*" element={<NoEncontrado />} />
      </Route>
    </Routes>
  )
}