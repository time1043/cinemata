import { Component, OnInit } from '@angular/core'
import { MovieListItem } from '../movie-list-item/movie-list-item'
import { environment } from '@/environments/environment'

@Component({
  imports: [MovieListItem],
  selector: 'app-movie-list',
  styleUrl: './movie-list.css',
  templateUrl: './movie-list.html',
})
export class MovieList implements OnInit {
  ngOnInit(): void {
    console.log(environment.TMDB_API_URL)
  }
}
