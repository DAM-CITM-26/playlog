import { Outlet } from 'react-router-dom'
import Cabecera from './Cabecera'
import BarraPestanas from './BarraPestanas'
import estilos from './Layout.module.css'

export default function Layout() {
  return (
    <>
      <Cabecera />
      <main className={estilos.contenido}>
        <Outlet />
        <p className={estilos.fuente}>Datos e imágenes de <a href="https://rawg.io">RAWG</a></p>
      </main>
      <BarraPestanas />
    </>
  )
}
