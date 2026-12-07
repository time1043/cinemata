import { Component, signal } from '@angular/core'
import { MatDividerModule } from '@angular/material/divider'
import { RouterOutlet } from '@angular/router'
import { Navbar } from './common/navbar/navbar'
import { MovieList } from './module/movie/movie-list/movie-list'
import { MovieSearch } from './module/movie/movie-search/movie-search'

@Component({
  imports: [RouterOutlet, Navbar, MovieList, MatDividerModule, MovieSearch],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  currentPage = signal<Page>('movie-trending')
}
