//Los iconos de la app, dibujados con lineas (SVG). Cada texto es el recorrido del lapiz
const DIBUJOS = {
  inicio: 'M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z',
  buscar: 'M11 4a7 7 0 1 0 0 14a7 7 0 0 0 0-14zM16 16l5 5',
  guardado: 'M6 3h12v18l-6-5-6 5z',
}

//stroke="currentColor" = el icono se pinta del mismo color que el texto de su alrededor
export default function Icono({ nombre }) {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={DIBUJOS[nombre]} />
    </svg>
  )
}
