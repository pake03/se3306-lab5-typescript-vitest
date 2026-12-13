export type Movie = {
  id: number
  title: string
  year: number
  rating: number
  watched: boolean
}

export type MovieDraft = Omit<Movie, 'id' | 'watched'>
export type MovieSummary = Pick<Movie, 'title' | 'year'>
export type RequestStatus = 'idle' | 'loading' | 'success' | 'error'

export function formatYear(year: number): string {
  return `${year} 年`
}

export function topN<T>(items: T[], count = items.length): T[] {
  return items.slice(0, Math.max(0, count))
}

export function filterWatched(movies: Movie[]): Movie[] {
  return movies.filter((movie) => movie.watched)
}

export function sortByRating(movies: Movie[]): Movie[] {
  return [...movies].sort((left, right) => right.rating - left.rating)
}
