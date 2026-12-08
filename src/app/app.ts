import { Component, inject } from '@angular/core'
import { MatDividerModule } from '@angular/material/divider'
import { RouterOutlet } from '@angular/router'
import { Navbar } from './common/navbar/navbar'
import { MovieList } from './module/movie/movie-list/movie-list'
import { MovieSearch } from './module/movie/movie-search/movie-search'
import { PageService } from './page-service'
import { FavoriteMovie } from './module/movie/favorite-movie/favorite-movie'

@Component({
  imports: [RouterOutlet, Navbar, MovieList, MatDividerModule, MovieSearch, FavoriteMovie],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  pageService = inject(PageService)
  isMovieTrending = this.pageService.isMovieTrending
  isMovieSearch = this.pageService.isMovieSearch
  isFavoriteMovie = this.pageService.isFavoriteMovie
}
