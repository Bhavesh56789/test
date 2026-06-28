import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  template: `
    <nav>
      <a routerLink="/products">Products</a>
      <a routerLink="/categories">Categories</a>
      <a routerLink="/users">Users</a>
      <a routerLink="/uploads">Bulk Upload</a>
      <a routerLink="/reports">Reports</a>
    </nav>
    <div class="container"><router-outlet /></div>
  `
})
export class AppComponent {}
