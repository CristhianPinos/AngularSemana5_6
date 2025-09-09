import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="usuarios-container">
      <h2>Panel de Usuarios</h2>
      
      @if (authService.isAuthenticated()) {
        <div class="welcome-section">
          <h3>¡Bienvenido!</h3>
          <p>Te has logeado correctamente</p>
          <p><strong>Nombre:</strong> {{ authService.getCurrentUser()?.nombre }}</p>
          <p><strong>Correo:</strong> {{ authService.getCurrentUser()?.correo }}</p>
          
          <button (click)="logout()" class="btn btn-danger">
            Cerrar Sesión
          </button>
        </div>
      } @else {
        <div class="not-authenticated">
          <p>Redirigiendo al login...</p>
        </div>
      }
    </div>
  `,
  styles: [`
    .usuarios-container {
      max-width: 600px;
      margin: 2rem auto;
      padding: 2rem;
    }
    
    .welcome-section {
      text-align: center;
    }
    
    .btn {
      margin-top: 1rem;
      padding: 0.5rem 1rem;
      background-color: #dc3545;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
  `]
})
export class UsuariosComponent implements OnInit {
  constructor(public authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    // Si no está autenticado, redirigir al login de usuarios
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/usuarios/login']);
    }
  }

  logout(): void {
    this.authService.logout().subscribe({
      next: () => {
        this.router.navigate(['/usuarios/login']);
      },
      error: (error) => {
        console.error('Error al cerrar sesión:', error);
      }
    });
  }
}