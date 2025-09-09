import { Routes } from '@angular/router';
import { ClienteComponent } from './cliente/cliente.component';
import { UsuariosComponent } from './Administracion/usuarios/usuarios.component';
import { AccesosComponent } from './Administracion/accesos/accesos.component';
import { NuevoClienteComponent } from './cliente/nuevo-cliente/nuevo-cliente.component';
import { RolComponent } from './Administracion/roles/roles.component';
import { NuevoRolComponent } from './Administracion/roles/nuevo-rol.component';
import { LoginComponent } from './Administracion/login/login.component';
import { AuthGuard } from './Administracion/auth/auth.guard';
import { LayoutComponent } from './Administracion/layout/layout.component';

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

  { path: 'usuarios/login', component: LoginComponent },
  { 
    path: 'usuarios', 
    component: UsuariosComponent,
    canActivate: [AuthGuard]
  },
  { path: '', redirectTo: '/usuarios/login', pathMatch: 'full' },
  { path: '**', redirectTo: '/usuarios/login' },
  {
    path: 'admin',
    children: [
      {
        path: 'usuarios',
        component: LoginComponent,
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
