import { NgModule } from '@angular/core';

import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AuthGuard } from './auth.guard';
import { Routes } from '@angular/router';

import { UsuarioComponent } from './usuario/usuario.component';
import { CategoriaComponent } from './categoria/categoria.component';
import { SolicitudesComponent } from './solicitudes/solicitudes.component';
import { ReporteComponent } from './reporte/reporte.component';
import { ReportevisitaComponent } from './reporte/reportevisita/reportevisita.component';
import { NoticiasComponent } from './noticias/noticias.component';
import { SolmultimediaComponent } from './solicitudes/solmultimedia/solmultimedia.component';
import { SolreseniasComponent } from './solicitudes/solresenias/solresenias.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { ProfileComponent } from './profile/profile.component';
import { SoleventosComponent } from './solicitudes/soleventos/soleventos.component';
import { AdminlugarturisticoComponent } from './adminlugarturistico/adminlugarturistico.component';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'reset-password',
    component: ResetPasswordComponent,
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [AuthGuard],
    children: [
      {
        path: 'adminlugarturistico',
        component: AdminlugarturisticoComponent
      },
      {
        path: 'solicitudes',
        component: SolicitudesComponent
      },
      {
        path: 'solmultimedia',
        component: SolmultimediaComponent
      },
      {
        path: 'solresenia',
        component: SolreseniasComponent
      },
      {
        path: 'soleventos',
        component: SoleventosComponent
      },


      {
        path: 'usuario',
        component: UsuarioComponent
      },
      {
        path: 'categoria',
        component: CategoriaComponent
      },
      {
        path: 'reporte',
        component: ReporteComponent,
        children:[

        ]
      },
      { path: 'reportevisita', component: ReportevisitaComponent },
      {
        path: 'noticias',
        component: NoticiasComponent
      },
       {
        path: 'profile',
        component: ProfileComponent
      },




    ]
  },
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: '/login'
  }
];
