import { useContext, useState } from 'react'
import Chips from '../components/Chips'
import FilaJuego from '../components/FilaJuego'
import Vacio from '../components/Vacio'
import { BibliotecaContext } from '../context/biblioteca-context'
import { ESTADOS, filtrarPorEstado } from '../utils/biblioteca'
import estilos from './Biblioteca.module.css'

//Cojemos el provider (los juegos que tenemos marcados)
export default function Biblioteca() {
  const { biblioteca } = useContext(BibliotecaContext)
  const [filtro, setFiltro] = useState('Todos') //Por default empieza en todos
  //Calculamos el estado para saber que juegos enseñar
  const entradas = filtrarPorEstado(biblioteca, filtro)

  //Si no hay juegos que mostrar, sale el aviso; si hay, una fila por juego
  return (
    <section className={estilos.pantalla}>
      <Chips opciones={['Todos', ...ESTADOS]} valor={filtro} onCambio={setFiltro} />

      {entradas.length === 0 ? (
        <Vacio icono="📚" texto="Añade juegos desde su ficha." />
      ) : (
        <ul className={estilos.lista}>
          {entradas.map((entrada) => (
            <FilaJuego key={entrada.juegoId} juego={{ ...entrada, id: entrada.juegoId }}>
              <p className={estilos.estado}>
                {entrada.estado}
                {entrada.valoracion > 0 && ` · ${'★'.repeat(entrada.valoracion)}`}
              </p>
            </FilaJuego>
          ))}
        </ul>
      )}
    </section>
  )
}
