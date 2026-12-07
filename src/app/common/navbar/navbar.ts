import { Component, model } from '@angular/core'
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
  page = model.required<string>()

  handleGoTo(value: Page) {
    this.page.set(value)
  }
}
