import { useState } from 'react'
import { useJuegos } from '../hooks/useJuegos' //Nuestro hook: nos da los juegos, si carga, si hay error y reintentar
import { useBusqueda } from '../hooks/useBusqueda' //Busca en todo RAWG lo que escribimos
import {
  buscarJuegos,
  filtrarJuegos,
  generosPrincipales,
  juntarJuegos,
  plataformasDisponibles,
  portadasDeGeneros,
} from '../utils/juegos'
import Cargando from '../components/Cargando'
import Chips from '../components/Chips'
import ErrorCarga from '../components/ErrorCarga'
import FilaJuego from '../components/FilaJuego'
import Icono from '../components/Icono'
import SinConexion from '../components/SinConexion'
import Vacio from '../components/Vacio'
import estilos from './Catalogo.module.css'

//La pantalla Buscador (/catalogo). Tiene dos caras:
//- al entrar: una baldosa por cada genero
//- al escribir o pulsar un genero: la lista de juegos que coinciden, con los chips de plataforma
export default function Catalogo() {
  const { juegos, cargando, error, sinConexion, reintentar } = useJuegos() //Cogemos lo que nos devuelve el hook
  const [texto, setTexto] = useState('') //Lo que va escribiendo el usuario en el buscador. Empieza vacio
  const busqueda = useBusqueda(texto)
  const [genero, setGenero] = useState('Todos') //La baldosa pulsada
  const [plataforma, setPlataforma] = useState('Todas') //El chip de plataforma elegido

  if (sinConexion) return <SinConexion /> //No hay internet: solo el aviso
  if (cargando) return <Cargando texto="Cargando juegos…" /> //Todavia esperando a la api
  if (error) return <ErrorCarga mensaje={error} onReintentar={reintentar} /> //La api ha fallado

  const buscando = texto.trim() !== '' || genero !== 'Todos'

  //Si hay texto, a los 120 juegos les sumamos los que ha encontrado RAWG
  const disponibles = texto.trim() === '' ? juegos : juntarJuegos(juegos, busqueda.juegos)
  //Primero buscamos por el texto y luego filtramos por genero y plataforma
  const encontrados = filtrarJuegos(buscarJuegos(disponibles, texto), { plataforma, genero })
  const sinJuegos = busqueda.fallo ? 'No se ha podido buscar en RAWG.' : 'Sin resultados.'

  //Cancelar lo deja todo como al entrar
  function cancelar() {
    setTexto('')
    setGenero('Todos')
    setPlataforma('Todas')
  }

  return (
    <section className={estilos.pantalla}>
      <div className={estilos.barra}>
        <div className={estilos.caja}>
          <label className={estilos.oculto} htmlFor="buscar">Buscar juego</label>
          <input
            id="buscar"
            className={estilos.buscador}
            type="search"
            value={texto}
            onChange={(evento) => setTexto(evento.target.value)}
          />
          <Icono nombre="buscar" />
        </div>
        {buscando && (
          <button className={estilos.cancelar} type="button" onClick={cancelar}>Cancelar</button>
        )}
      </div>

      {buscando ? (
        <>
          <Chips
            opciones={['Todas', ...plataformasDisponibles(juegos)]}
            valor={plataforma}
            onCambio={setPlataforma}
          />
          <p className={estilos.contador} role="status">
            {genero !== 'Todos' && `${genero} · `}{encontrados.length} juegos
          </p>
          {encontrados.length === 0 && (
            busqueda.buscando ? <Cargando texto="Buscando…" /> : <Vacio icono="🔎" texto={sinJuegos} />
          )}
          {encontrados.length > 0 && (
            <ul className={estilos.lista}>
              {encontrados.map((juego) => <FilaJuego key={juego.id} juego={juego} />)}
            </ul>
          )}
        </>
      ) : (
        <div className={estilos.baldosas}>
          {portadasDeGeneros(juegos, generosPrincipales(juegos, 10)).map((baldosa) => (
            <button key={baldosa.genero} className={estilos.baldosa} type="button" onClick={() => setGenero(baldosa.genero)}>
              <img src={baldosa.imagen} alt="" loading="lazy" />
              <span>{baldosa.genero}</span>
            </button>
          ))}
        </div>
      )}
    </section>
  )
}
