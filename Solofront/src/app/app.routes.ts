import { Routes } from '@angular/router';
import { ClienteComponent } from './cliente/cliente.component';
import { UsuariosComponent } from './Administracion/usuarios/usuarios.component';
import { AccesosComponent } from './Administracion/accesos/accesos.component';
import { NuevoClienteComponent } from './cliente/nuevo-cliente/nuevo-cliente.component';
import { RolComponent } from './Administracion/roles/roles.component';
import { NuevoRolComponent } from './Administracion/roles/nuevo-rol.component';

export const routes: Routes = [
  {
    path: '',
    component: ClienteComponent,
    pathMatch: 'full',
  },
  {
    path: 'nuevo-cliente',
    component: NuevoClienteComponent,
    pathMatch: 'full',
  },
  {
    path: 'editar-cliente/:parametro',
    component: NuevoClienteComponent,
    pathMatch: 'full',
  },
  { path: 'roles', component: RolComponent },
  { path: 'nuevo-rol', component: NuevoRolComponent },
  { path: 'editar-rol/:id', component: NuevoRolComponent },
  { path: '', redirectTo: '/roles', pathMatch: 'full' },
  {
  path: 'admin',
  children: [
    {
      path: 'usuarios',
      component: UsuariosComponent,
    },
    {
      path: 'roles',
      component: RolComponent,
    },
    {
      path: 'accesos',
      component: AccesosComponent,
    },
  ],
},
];
