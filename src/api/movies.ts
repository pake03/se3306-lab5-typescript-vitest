import { seedMovies } from '../data/movies'
import type { Movie } from '../types'

export async function fetchMovies(): Promise<Movie[]> {
  await new Promise<void>((resolve) => window.setTimeout(resolve, 300))
  return seedMovies.map((movie) => ({ ...movie }))
}
