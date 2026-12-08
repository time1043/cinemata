import { Routes } from '@angular/router'
import { FavoriteMovie } from './module/movie/favorite-movie/favorite-movie'
import { MovieList } from './module/movie/movie-list/movie-list'
import { MovieSearch } from './module/movie/movie-search/movie-search'

export const routes: Routes = [
  { path: '', redirectTo: 'movie/trending', pathMatch: 'full' },
  {
    path: 'movie',
    children: [
      { path: 'trending', component: MovieList },
      { path: 'search', component: MovieSearch },
      { path: 'favorite', component: FavoriteMovie },
    ],
  },
]
