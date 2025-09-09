import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterOutlet } from '@angular/router';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterOutlet],
  template: `
    <div class="layout">
      <header class="header">
        <h1>Mi Aplicación</h1>
        <nav class="nav">
          <a routerLink="/usuarios" routerLinkActive="active">Usuarios</a>
          <a routerLink="/roles" routerLinkActive="active">Roles</a>
          @if (authService.isAuthenticated()) {
            <button (click)="logout()" class="logout-btn">Cerrar Sesión</button>
          }
        </nav>
      </header>
      
      <main class="main-content">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .layout {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }
    
    .header {
      background-color: #343a40;
      color: white;
      padding: 1rem 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .nav {
      display: flex;
      gap: 1rem;
      align-items: center;
    }
    
    .nav a {
      color: white;
      text-decoration: none;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      transition: background-color 0.3s;
    }
    
    .nav a:hover, .nav a.active {
      background-color: #007bff;
    }
    
    .logout-btn {
      background-color: #dc3545;
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      cursor: pointer;
    }
    
    .logout-btn:hover {
      background-color: #c82333;
    }
    
    .main-content {
      flex: 1;
      padding: 2rem;
      background-color: #f8f9fa;
    }
  `]
})
export class LayoutComponent {
  constructor(public authService: AuthService) {}

  logout(): void {
    this.authService.logout().subscribe();
  }
}