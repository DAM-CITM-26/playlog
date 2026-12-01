import { Outlet } from 'react-router-dom'
import Cabecera from './Cabecera'
import BarraPestanas from './BarraPestanas'

export default function Layout() {
  return (
    <>
      <Cabecera />
      <main>
        <Outlet />
      </main>
      <BarraPestanas />
    </>
  )
}
