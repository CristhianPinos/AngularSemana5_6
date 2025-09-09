import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { RolService } from '../../Services/rol.service';
import { IRol } from '../../interfases/irol';

declare const Swal: any;

@Component({
  selector: 'app-rol',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './roles.component.html',
  styleUrl: './roles.component.css',
})
export class RolComponent {
  lista_roles: IRol[] = [];

  constructor(private rolService: RolService) {}

  ngOnInit() {
    this.cargarTabla();
  }

  cargarTabla() {
    this.rolService.todos().subscribe((roles) => {
      this.lista_roles = roles;
    });
  }

  eliminarRol(id: number) {
    Swal.fire({
      title: 'Roles',
      text: '¿Está seguro que desea eliminar este rol?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonText: 'Cancelar',
      confirmButtonText: 'Eliminar',
    }).then((result: any) => {
      if (result.isConfirmed) {
        this.rolService.eliminarRol(id).subscribe(() => {
          this.cargarTabla();
          Swal.fire('Eliminado!', 'El rol fue eliminado con éxito.', 'success');
        });
      }
    });
  }
}