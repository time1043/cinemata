import { MovieVo, TrendingMoviesResponse } from '@/app/types/movie.type'
import { environment } from '@/environments/environment'
import { HttpClient } from '@angular/common/http'
import { inject, Service, signal } from '@angular/core'

@Service()
export class MovieListService {
  // private static count = 0

  // constructor() {
  //   console.log('MovieListService instance #', ++MovieListService.count)
  // }

  httpClient = inject(HttpClient)

  movies = signal<MovieVo[]>([])
  isLoading = signal(false)

  private readonly CACHE_TTL = 5 * 60 * 1000

  private trendingMoviesCache: {
    data: MovieVo[]
    timestamp: number
  } | null = null

  getTrendingMovies() {
    // Cache hit ...
    if (
      this.trendingMoviesCache &&
      Date.now() - this.trendingMoviesCache.timestamp < this.CACHE_TTL
    ) {
      console.log('Cache hit ...')
      this.movies.set(this.trendingMoviesCache.data)
      return
    }

    // Cache miss, request ...
    console.log('Cache miss, request ...')

    this.isLoading.set(true)

    const time_window = 'week'
    this.httpClient
      .get<TrendingMoviesResponse>(`${environment.TMDB_API_URL}/trending/movie/${time_window}`, {
        headers: {
          Authorization: `Bearer ${environment.TMDB_API_KEY}`,
        },
      })
      .subscribe({
        next: (data) => {
          const movies = data.results.map((movie) => {
            return {
              id: movie.id,
              title: movie.title,
              overview: movie.overview,
              poster_path: movie.poster_path,
            } as MovieVo
          })

          // Cache update
          this.trendingMoviesCache = {
            data: movies,
            timestamp: Date.now(),
          }

          this.movies.set(movies)
          this.isLoading.set(false)
        },
        error: (error) => {
          console.error(error)
          this.isLoading.set(false)
        },
      })
  }
}
