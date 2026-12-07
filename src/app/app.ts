import { Component } from '@angular/core'
import { RouterOutlet } from '@angular/router'
import { Navbar } from './common/navbar/navbar'
import { MovieList } from './module/movie/movie-list/movie-list'

@Component({
  imports: [RouterOutlet, Navbar, MovieList],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
