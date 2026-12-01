import { Link } from 'react-router-dom'

export default function Cabecera() {
  return (
    <header className="cabecera">
      <h1><Link className="logo" to="/">Playlog</Link></h1>
      <span className="tag tag-sprint">Sprint 2</span>
    </header>
  )
}
