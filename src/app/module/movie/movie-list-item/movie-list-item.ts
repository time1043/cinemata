import { MovieVo } from '@/app/types/movie.type'
import { Component, computed, inject, input } from '@angular/core'
import { MatButtonModule } from '@angular/material/button'
import { MatCardModule } from '@angular/material/card'
import { FavoriteMovieService } from '../favorite-movie/favorite-movie-service'

@Component({
  imports: [MatCardModule, MatButtonModule],
  selector: 'app-movie-list-item',
  styleUrl: './movie-list-item.css',
  templateUrl: './movie-list-item.html',
})
export class MovieListItem {
  movie = input.required<MovieVo>()

  favoriteMovieService = inject(FavoriteMovieService)
  isFavorite = computed(() => this.favoriteMovieService.isFavoriteMovieInList(this.movie().id))
}
