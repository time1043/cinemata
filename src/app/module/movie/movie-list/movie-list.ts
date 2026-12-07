import { Spinner } from '@/app/common/spinner/spinner'
import { Component, inject, OnInit } from '@angular/core'
import { MovieListItem } from '../movie-list-item/movie-list-item'
import { MovieListService } from './movie-list-service'

@Component({
  imports: [MovieListItem, Spinner],
  selector: 'app-movie-list',
  styleUrl: './movie-list.css',
  templateUrl: './movie-list.html',
})
export class MovieList implements OnInit {
  ngOnInit(): void {
    this.movieListService.getTrendingMovies()
  }

  movieListService = inject(MovieListService)
  movies = this.movieListService.movies
  isLoading = this.movieListService.isLoading
}
