import { afterEach, describe, expect, it, vi } from 'vitest'
import { fetchMovies } from './movies'
import { seedMovies } from '../data/movies'

describe('fetchMovies demo API', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('returns a copy of the local fixture after the demo delay', async () => {
    vi.useFakeTimers()
    const request = fetchMovies()
    await vi.advanceTimersByTimeAsync(300)
    const movies = await request

    expect(movies).toEqual(seedMovies)
    expect(movies).not.toBe(seedMovies)
    expect(movies[0]).not.toBe(seedMovies[0])
  })
})
