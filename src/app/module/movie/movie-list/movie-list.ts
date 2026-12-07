import { Component } from '@angular/core'
import { MovieListItem } from '../movie-list-item/movie-list-item'

@Component({
  imports: [MovieListItem],
  selector: 'app-movie-list',
  styleUrl: './movie-list.css',
  templateUrl: './movie-list.html',
})
export class MovieList {}
