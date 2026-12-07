import { Spinner } from '@/app/common/spinner/spinner'
import { MovieVo, TrendingMoviesResponse } from '@/app/types/movie.type'
import { environment } from '@/environments/environment'
import { HttpClient } from '@angular/common/http'
import { Component, inject, OnInit, signal } from '@angular/core'
import { MovieListItem } from '../movie-list-item/movie-list-item'

@Component({
  imports: [MovieListItem, Spinner],
  selector: 'app-movie-list',
  styleUrl: './movie-list.css',
  templateUrl: './movie-list.html',
})
export class MovieList implements OnInit {
  ngOnInit(): void {
    this.getTrendingMovies()
  }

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
