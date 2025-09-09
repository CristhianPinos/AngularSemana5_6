import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { RolService } from '../../Services/rol.service';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

declare const Swal: any;

@Component({
  selector: 'app-nuevo-rol',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './nuevo-rol.component.html',
  styleUrl: './roles.component.css',
})
export class NuevoRolComponent {
  rolForm: FormGroup;
  titulo_formulario = 'Registrar nuevo Rol';
  id: number = 0;
  editar: boolean = false;

  constructor(
    private rolService: RolService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.rolForm = new FormGroup({
      nombre: new FormControl(''),
      descripcion: new FormControl(''),
      nivel: new FormControl(1, [Validators.required, Validators.min(1)]),
      activo: new FormControl(true),
    });

    this.route.params.subscribe((params) => {
      if (params['id']) {
        this.titulo_formulario = 'Editar Rol';
        this.id = params['id'];
        this.editar = true;
        this.rolService.unRol(this.id).subscribe((rol) => {
          this.rolForm.patchValue(rol);
        });
      }
    });
  }

  guardarRol() {
    if (this.rolForm.invalid) return;

    const rol = this.rolForm.value;
    if (this.editar) {
      rol.id = this.id;
      this.rolService.actualizarRol(rol).subscribe(() => {
        Swal.fire('Éxito', 'Rol actualizado con éxito', 'success');
        this.router.navigate(['/roles']);
      });
    } else {
      this.rolService.guardarRol(rol).subscribe(() => {
        Swal.fire('Éxito', 'Rol registrado con éxito', 'success');
        this.router.navigate(['/roles']);
      });
    }
  }
}