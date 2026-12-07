import { PageService } from '@/app/page-service'
import { Page } from '@/app/types/page.type'
import { Component, inject } from '@angular/core'
import { MatButtonModule } from '@angular/material/button'
import { MatIconModule } from '@angular/material/icon'
import { MatToolbarModule } from '@angular/material/toolbar'

@Component({
  imports: [MatToolbarModule, MatButtonModule, MatIconModule],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  Page = Page

  pageService = inject(PageService)
}
