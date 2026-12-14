import { describe, expect, it } from 'vitest'
import { filtrarJuegos } from './juegos'

// Datos pequeños de prueba: no dependen de la API ni de una conexión a internet.
const juegos = [
  { id: 1, titulo: 'Juego de estrategia', plataformas: ['PC'], genero: 'Estrategia' },
  { id: 2, titulo: 'Juego de carreras', plataformas: ['PC', 'Navegador'], genero: 'Carreras' },
  { id: 3, titulo: 'Estrategia en navegador', plataformas: ['Navegador'], genero: 'Estrategia' },
]

describe('filtrarJuegos — Jie', () => {
  it('combina plataforma y género: el juego debe cumplir los dos filtros', () => {
    const resultado = filtrarJuegos(juegos, { plataforma: 'PC', genero: 'Estrategia' })

    expect(resultado.map((juego) => juego.id)).toEqual([1])
  })

  it('mantiene todos los juegos cuando se eligen Todas y Todos', () => {
    const resultado = filtrarJuegos(juegos, { plataforma: 'Todas', genero: 'Todos' })

    expect(resultado).toEqual(juegos)
  })

  it('devuelve una lista vacía si ningún juego cumple los filtros', () => {
    const resultado = filtrarJuegos(juegos, { plataforma: 'PC', genero: 'Aventura' })

    expect(resultado).toEqual([])
  })

  it('admite una lista de juegos vacía', () => {
    const resultado = filtrarJuegos([], { plataforma: 'Todas', genero: 'Todos' })

    expect(resultado).toEqual([])
  })
})
