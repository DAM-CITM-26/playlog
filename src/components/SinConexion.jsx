//El aviso que sale cuando nos quedamos sin internet, en lugar de las tarjetas
//No lleva boton de Reintentar: cuando vuelve la conexion, los hooks piden los datos otra vez solos
//role="alert" hace que el lector de pantalla avise en cuanto aparece
export default function SinConexion() {
  return (
    <div className="vacio" role="alert">
      <p className="icono" aria-hidden="true">📡</p>
      <p>Sin conexión</p>
      <p className="card-meta">Conéctate a internet para ver los juegos. Se cargarán solos cuando vuelva la conexión.</p>
    </div>
  )
}
