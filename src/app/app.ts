import { Component } from '@angular/core'
import { MatDividerModule } from '@angular/material/divider'
import { RouterOutlet } from '@angular/router'
import { Navbar } from './common/navbar/navbar'

@Component({
  imports: [RouterOutlet, Navbar, MatDividerModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
