import { ref } from 'vue'
import type { Movie, MovieDraft } from '../types'

const STORAGE_KEY = 'lab5-movie-list'

function readMovies(): Movie[] {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (raw === null) return []

  try {
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(isMovie)
  } catch {
    return []
  }
}

function isMovie(value: unknown): value is Movie {
  if (typeof value !== 'object' || value === null) return false
  const movie = value as Partial<Movie>
  return typeof movie.id === 'number'
    && typeof movie.title === 'string'
    && typeof movie.year === 'number'
    && typeof movie.rating === 'number'
    && typeof movie.watched === 'boolean'
}

export function useMovies() {
  const movies = ref<Movie[]>(readMovies())

  function persist(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(movies.value))
  }

  function add(input: MovieDraft): Movie {
    const movie: Movie = { ...input, id: Date.now(), watched: false }
    movies.value = [...movies.value, movie]
    persist()
    return movie
  }

  function toggle(id: number): void {
    movies.value = movies.value.map((movie) => (
      movie.id === id ? { ...movie, watched: !movie.watched } : movie
    ))
    persist()
  }

  function remove(id: number): void {
    movies.value = movies.value.filter((movie) => movie.id !== id)
    persist()
  }

  return { movies, add, toggle, remove }
}
