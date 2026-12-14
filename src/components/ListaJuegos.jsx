import TarjetaJuego from './TarjetaJuego'
import Vacio from './Vacio'
import estilos from './ListaJuegos.module.css'

//La cuadricula de tarjetas. La usan Tendencia y Catalogo, cada una con sus opciones:
//- mostrarPuesto: si sale el "#1, #2..." encima de cada tarjeta (en Tendencia si, en Catalogo no)
//- conEnlace: si al pulsar la tarjeta se abre su ficha (por defecto, en ambas pantallas)
//- vacio: el texto que sale si no hay ningun juego
export default function ListaJuegos({
  juegos,
  mostrarPuesto = true,
  conEnlace = true,
  vacio = 'No hay juegos con estos filtros.',
}) {
  if (juegos.length === 0) { //Si la lista esta vacia enseñamos el aviso en vez de las tarjetas
    return <Vacio icono="🔎" texto={vacio} />
  }

  //Recorremos los juegos con .map() y por cada uno pintamos una tarjeta
  //key={juego.id} es el identificador unico que React necesita en las listas
  return (
    <div className={estilos.lista}>
      {juegos.map((juego, indice) => (
        <TarjetaJuego
          key={juego.id}
          juego={juego}
          puesto={mostrarPuesto ? indice + 1 : null}
          conEnlace={conEnlace}
        />
      ))}
    </div>
  )
}
