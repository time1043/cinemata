import { Component, signal } from '@angular/core'
import { form, FormField } from '@angular/forms/signals'
import { MatButtonModule } from '@angular/material/button'
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatInputModule } from '@angular/material/input'

type MovieSearchData = {
  title: string
}

@Component({
  imports: [MatFormFieldModule, MatInputModule, MatButtonModule, FormField],
  selector: 'app-movie-search',
  styleUrl: './movie-search.css',
  templateUrl: './movie-search.html',
})
export class MovieSearch {
  movieSearchModel = signal<MovieSearchData>({
    title: '',
  })
  movieSearchForm = form(this.movieSearchModel)

  handleSearch(event: Event) {
    event.preventDefault()

    console.log('mock:', this.movieSearchForm.title().value())

    this.movieSearchForm().value.set({ title: '' })
  }
}
