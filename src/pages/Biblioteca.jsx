import { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import Chips from '../components/Chips'
import Vacio from '../components/Vacio'
import { BibliotecaContext } from '../context/biblioteca-context'
import { ESTADOS, filtrarPorEstado } from '../utils/biblioteca'
import estilos from './Biblioteca.module.css'

//Biblioteca.jsx es la pantalla que muestra los juegos guardados. 
// Coge la lista del Context, guarda el filtro elegido en un useState, 
// usa filtrarPorEstado para quedarse con los juegos de ese estado y 
// pinta una fila por juego con un enlace a su ficha. 
// Si no hay ninguno, enseña el aviso Vacio.

//Cojemos el provider (los juegos que tenemos marcados)
export default function Biblioteca() {
  const { biblioteca } = useContext(BibliotecaContext)
  const [filtro, setFiltro] = useState('Todos') //Por default empieza en todos
  //Calculamos el estado para saber que juegos enseñar
  const entradas = filtrarPorEstado(biblioteca, filtro)

  //Si no hay juegos que mostrar, sale el aviso; si hay, una fila por juego
  return (
    <section className="stack">
      <h2>Mi biblioteca</h2>
      <Chips opciones={['Todos', ...ESTADOS]} valor={filtro} onCambio={setFiltro} />

      {entradas.length === 0 ? (
        <Vacio icono="📚" texto="Añade juegos desde su ficha." />
      ) : (
        <ul className={estilos.lista}>
          {entradas.map((entrada) => (
            <li key={entrada.juegoId} className={estilos.fila}>
              <span className={estilos.avatar} aria-hidden="true">{entrada.titulo.charAt(0)}</span>
              <Link className={estilos.enlace} to={`/juego/${entrada.juegoId}`}>
                <h3>{entrada.titulo}</h3>
                <p className="card-meta">
                  {entrada.estado}
                  {entrada.valoracion > 0 && ` · ${'★'.repeat(entrada.valoracion)}`}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}