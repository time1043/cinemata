export type MovieVo = {
  id: number
  title: string
  overview: string
  poster_path: string

  isFavorite?: boolean
}

export type Movie = {
  adult: boolean
  backdrop_path: string
  genre_ids: number[]
  id: number
  title: string
  original_language: string
  original_title: string
  overview: string
  popularity: number
  poster_path: string
  release_date: string
  softcore: boolean
  video: boolean
  vote_average: number
  vote_count: number
  media_type: string
}

export type TrendingMoviesResponse = {
  page: number
  results: Movie[]
  total_pages: number
  total_results: number
}

export type SearchMovieResponse = {
  page: number
  results: Movie[]
  total_pages: number
  total_results: number
}
