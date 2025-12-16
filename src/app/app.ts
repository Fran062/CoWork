import { Component, inject, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Header } from "./componentes/header/header";
import { HttpClient } from '@angular/common/http';
import { Toast } from "./componentes/toast/toast";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Toast],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  private httpClient = inject(HttpClient);

  protected readonly title = signal('CoWork');

  isLoginPage(): boolean {
    return this.router.url === '/login';
  }
  
  constructor(public router: Router) {}
}
