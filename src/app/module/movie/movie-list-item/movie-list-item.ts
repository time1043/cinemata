import { MovieVo } from '@/app/types/movie.type'
import { Component, input } from '@angular/core'
import { MatButtonModule } from '@angular/material/button'
import { MatCardModule } from '@angular/material/card'

@Component({
  imports: [MatCardModule, MatButtonModule],
  selector: 'app-movie-list-item',
  styleUrl: './movie-list-item.css',
  templateUrl: './movie-list-item.html',
})
export class MovieListItem {
  movie = input.required<MovieVo>()
}
