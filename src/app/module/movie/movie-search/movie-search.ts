import { MovieVo, SearchMovieResponse } from '@/types/movie.type'
import { environment } from '@/environments/environment'
import { HttpClient } from '@angular/common/http'
import { Component, inject, OnInit, signal } from '@angular/core'
import { form, FormField, pattern, required } from '@angular/forms/signals'
import { ActivatedRoute, Router } from '@angular/router'
import { MatButtonModule } from '@angular/material/button'
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatInputModule } from '@angular/material/input'
import { Spinner } from '@/app/common/spinner/spinner'
import { MovieListItem } from '../movie-list-item/movie-list-item'

type MovieSearchData = {
  title: string
}

@Component({
  imports: [MatFormFieldModule, MatInputModule, MatButtonModule, FormField, Spinner, MovieListItem],
  selector: 'app-movie-search',
  styleUrl: './movie-search.css',
  templateUrl: './movie-search.html',
})
export class MovieSearch implements OnInit {
  ngOnInit() {
    const title = this.route.snapshot.queryParamMap.get('title') ?? ''
    if (title) {
      this.movieSearchModel.set({ title })
      this.searchMovies(title)
    }
  }

  private router = inject(Router)
  private route = inject(ActivatedRoute)

  movieSearchModel = signal<MovieSearchData>({
    title: '',
  })
  movieSearchForm = form(this.movieSearchModel, (schemaPath) => {
    required(schemaPath.title, { message: 'title is required' })
    // minLength(schemaPath.title, 2, { message: 'title must be at least 2 characters' })
    pattern(schemaPath.title, /\S/, { message: 'title cannot consist entirely of spaces' })
  })

  handleSearch(event: Event) {
    event.preventDefault()
    if (this.movieSearchForm().invalid()) return

    const title = this.movieSearchForm.title().value()

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { title },
      queryParamsHandling: 'merge',
    })

    this.searchMovies(title)
  }

  httpClient = inject(HttpClient)

  movies = signal<MovieVo[]>([])
  isLoading = signal(false)

  searchMovies(query: string) {
    this.isLoading.set(true)

    this.httpClient
      .get<SearchMovieResponse>(`${environment.TMDB_API_URL}/search/movie`, {
        headers: {
          Authorization: `Bearer ${environment.TMDB_API_KEY}`,
        },
        params: {
          query,
        },
      })
      // .pipe(delay(2000))
      .subscribe((data) => {
        const movies = data.results.map((movie) => {
          return {
            id: movie.id,
            title: movie.title,
            overview: movie.overview,
            poster_path: movie.poster_path,
          } as MovieVo
        })
        this.movies.set(movies)
        this.isLoading.set(false)
      })
  }
}
