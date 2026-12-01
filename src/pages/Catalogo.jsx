import ListaJuegos from '../components/ListaJuegos'
import { JUEGOS } from '../data/juegos'

// Vista provisional: el equipo de datos la conectara a useJuegos() + API.
export default function Catalogo() {
  return (
    <section className="pantalla-tendencia">
      <div className="titulo-pagina">
        <h2>Catálogo</h2>
        <p>Explora todos los juegos disponibles.</p>
      </div>
      <ListaJuegos juegos={JUEGOS} mostrarPuesto={false} />
    </section>
  )
}
