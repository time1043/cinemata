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

  getTrendingMovies() {
    this.isLoading.set(true)

    const time_window = 'week'
    this.httpClient
      .get<TrendingMoviesResponse>(`${environment.TMDB_API_URL}/trending/movie/${time_window}`, {
        headers: {
          Authorization: `Bearer ${environment.TMDB_API_KEY}`,
        },
      })
      // .pipe(delay(2000))
      .subscribe((data) => {
        const movies = data.results.map((movie) => {
          return {
            id: movie.id,
            title: movie.title,
            overview: movie.overview,
            poster_path: movie.poster_path,
          } as MovieVo
        })
        this.movies.set(movies)
        this.isLoading.set(false)
      })
  }
}
