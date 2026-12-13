import { describe, expect, it } from 'vitest'
import { filterWatched, formatYear, sortByRating, topN } from './types'
import { seedMovies } from './data/movies'

describe('typed movie utilities', () => {
  it('formats years and returns the first n values with a default', () => {
    expect(formatYear(2026)).toBe('2026 年')
    expect(topN([1, 2, 3])).toEqual([1, 2, 3])
    expect(topN([1, 2, 3], 2)).toEqual([1, 2])
  })

  it('filters watched movies and sorts ratings without mutating the input', () => {
    const originalIds = seedMovies.map((movie) => movie.id)
    expect(filterWatched(seedMovies).every((movie) => movie.watched)).toBe(true)

    const sorted = sortByRating(seedMovies)
    expect(sorted[0]?.rating).toBe(9.3)
    expect(seedMovies.map((movie) => movie.id)).toEqual(originalIds)
    expect(sorted).not.toBe(seedMovies)
  })
})
