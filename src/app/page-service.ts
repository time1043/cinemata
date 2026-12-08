import { computed, Service, signal } from '@angular/core'
import { Page } from './types/page.type'

@Service()
export class PageService {
  // global state
  currentPage = signal<Page>(Page.MovieTrending)

  isMovieTrending = computed(() => this.currentPage() === Page.MovieTrending)
  isMovieSearch = computed(() => this.currentPage() === Page.MovieSearch)
  isFavoriteMovie = computed(() => this.currentPage() === Page.FavoriteMovie)

  navigateTo(value: Page) {
    this.currentPage.set(value)
  }
}
