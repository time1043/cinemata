import { Component, inject } from '@angular/core'
import { FavoriteMovieService } from './favorite-movie-service'
import { MovieListItem } from '../movie-list-item/movie-list-item'

@Component({
  imports: [MovieListItem],
  selector: 'app-favorite-movie',
  styleUrl: './favorite-movie.css',
  templateUrl: './favorite-movie.html',
})
export class FavoriteMovie {
  favoriteMovieService = inject(FavoriteMovieService)
  favoriteMovies = this.favoriteMovieService.favoriteMovies
}
