import { describe, expect, it } from 'vitest'
import { actualizarEntrada, filtrarPorEstado, recientes } from './biblioteca'

//Dos juegos de mentira para probar, sin api ni internet
const zelda = { id: 1, titulo: 'Zelda', genero: 'Aventura', imagen: 'zelda.jpg', plataformas: ['Nintendo'] }
const doom = { id: 2, titulo: 'Doom', genero: 'Shooter', imagen: 'doom.jpg', plataformas: ['PC'] }

describe('biblioteca — Marc', () => {
  it('añade un juego nuevo con su imagen y el estado elegido', () => {
    const resultado = actualizarEntrada([], zelda, { estado: 'Jugando' })

    expect(resultado).toHaveLength(1)
    expect(resultado[0]).toMatchObject({ juegoId: 1, titulo: 'Zelda', imagen: 'zelda.jpg', estado: 'Jugando' })
  })

  it('si el juego ya estaba, lo cambia sin repetirlo y conserva la reseña', () => {
    const antes = actualizarEntrada([], zelda, { estado: 'Jugando', resena: 'Muy bueno' })
    const resultado = actualizarEntrada(antes, zelda, { estado: 'Jugado' })

    expect(resultado).toHaveLength(1)
    expect(resultado[0]).toMatchObject({ estado: 'Jugado', resena: 'Muy bueno' })
  })

  it('no toca la biblioteca que recibe: devuelve una nueva', () => {
    const antes = []
    actualizarEntrada(antes, zelda, { estado: 'Jugado' })

    expect(antes).toEqual([])
  })

  it('filtra por estado, y con Todos los devuelve todos', () => {
    const una = actualizarEntrada([], zelda, { estado: 'Jugado' })
    const biblioteca = actualizarEntrada(una, doom, { estado: 'Quiero jugar' })

    expect(filtrarPorEstado(biblioteca, 'Jugado').map((entrada) => entrada.titulo)).toEqual(['Zelda'])
    expect(filtrarPorEstado(biblioteca, 'Todos')).toHaveLength(2)
  })

  it('recientes devuelve primero el ultimo juego tocado', () => {
    const una = actualizarEntrada([], zelda, { estado: 'Jugado' })
    const biblioteca = actualizarEntrada(una, doom, { estado: 'Jugando' })

    expect(recientes(biblioteca, 1).map((entrada) => entrada.titulo)).toEqual(['Doom'])
    expect(recientes(biblioteca, 4).map((entrada) => entrada.titulo)).toEqual(['Doom', 'Zelda'])
  })
})
