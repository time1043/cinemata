import { MovieVo } from '@/app/types/movie.type'
import { computed, Service, signal } from '@angular/core'

const FAVORITE_MOVIE_KEY = 'cinemata:favorite-movies'

@Service()
export class FavoriteMovieService {
  favoriteMovies = signal<MovieVo[]>(this.getFavoriteMovies())
  favIds = computed(() => new Set(this.favoriteMovies().map((m) => m.id)))

  private getFavoriteMovies() {
    const favoriteMoviesData = localStorage.getItem(FAVORITE_MOVIE_KEY)
    if (!favoriteMoviesData) {
      localStorage.setItem(FAVORITE_MOVIE_KEY, JSON.stringify([]))
      return []
    }

    return JSON.parse(favoriteMoviesData)
  }

  addFavoriteMovie(movie: MovieVo) {
    // If the movie is already in the list, just return
    if (this.isFavoriteMovieInList(movie.id)) {
      return
    }

    // Or add: update signal and localstorage
    this.favoriteMovies.update((movies) => [...movies, { ...movie, isFavorite: true }])
    localStorage.setItem(FAVORITE_MOVIE_KEY, JSON.stringify(this.favoriteMovies()))
  }

  removeFavoriteMovie(movieId: number) {
    const filterMovies = this.favoriteMovies().filter(
      (movie) => Number(movie.id) === Number(movieId),
    )
    localStorage.setItem(FAVORITE_MOVIE_KEY, JSON.stringify(filterMovies))
  }

  private isFavoriteMovieInList(movieId: number) {
    return this.favoriteMovies().some((movie) => Number(movie.id) === Number(movieId))
  }
}
