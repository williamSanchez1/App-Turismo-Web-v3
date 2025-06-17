import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';

import { NotificacionService } from '../services/notificacion.service';
import { UsuarioService } from '../services/usuario.service';

import { Usuario } from '../models/Usuario.model';
import { Rol } from '../models/Rol.model';

import { NotificacionComponent } from '../notificacion/notificacion.component';
import { RolComponent } from './rol/rol.component';

import { MatFormFieldModule } from '@angular/material/form-field';
import { RouterModule } from '@angular/router';
import { NgIf, DatePipe } from '@angular/common';
import { FormsModule,ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { MatSelectModule } from '@angular/material/select';
import { NotificaciontComponent } from '../notificacion/notificaciont/notificaciont.component';

import { MatInputModule } from '@angular/material/input';



@Component({
  selector: 'app-usuarios',
  templateUrl: './usuario.component.html',
  styleUrls: ['./usuario.component.scss'],
  standalone: true,
  imports: [
    CommonModule,FormsModule,MatFormFieldModule,MatInputModule,
    MatCardModule,
    MatButtonModule,MatSelectModule,
  ]
})
export class UsuarioComponent implements OnInit{
  usuarios: Usuario[] = [];
  rolesDisponibles:Rol[]=[];
  constructor(private usuarioService: UsuarioService,
    private dialog: MatDialog,
    private notificacionService: NotificacionService,

  ) {}

  ngOnInit(): void {
    this.cargarUsuarios()
    this.usuarioService.obtenerRoles().subscribe({
      next: (roles) => {
        this.rolesDisponibles = roles;
      }
    });

  }
  cargarUsuarios(){
    this.usuarioService.getUsers().subscribe({
      next: (data) => {
        this.usuarios = data.map(u => ({
          ...u,
          rolid: u.rolid ?? null // esto funciona si ya está en la interfaz
        }));
      },
      error: (err) => {
        console.error('Error al cargar los usuarios', err);
      }
    });
  }

  cambiarRolDeUsuario(userId: number, nuevoRolId: number) {
    this.usuarioService.actualizarRol(userId, nuevoRolId).subscribe({
      next: () => {
        alert('✅ Rol actualizado correctamente');
        this.cargarUsuarios(); // Refresca lista
      },
      error: (err) => {
        console.error('Error al cambiar rol:', err);
        alert('❌ No se pudo actualizar el rol');
      }
    });
  }

  abrirModal(userId: number) {
    const dialogRef = this.dialog.open(NotificacionComponent, {
      data: { userId },
      width: '500px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result && result.mensaje) {
        this.enviarNotificacion(result.userId, result.mensaje);
      }
    });
  }


  abrirModalCambiarRol(usuario: Usuario) {
    const dialogRef = this.dialog.open(RolComponent, {
      data: {
        userid: usuario.userid,
        usernombre: usuario.usernombre,
        rolnombre: usuario.rolnombre || 'Sin rol asignado',
        roles: this.rolesDisponibles
      },
      width: '500px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.cambiarRolDeUsuario(result.userId, result.rolid);
      }
    });
  }
  enviarNotificacion(userId: number, mensaje: string) {
    this.notificacionService.enviarNotificacion(userId, mensaje).subscribe({
      next: (response) => {
        alert('✅ Notificación enviada correctamente');
      },
      error: (err) => {
        alert('❌ Error al enviar notificación');
        console.error('Error al enviar notificación:', err);
      }
    });
  }

// Dentro de la clase
abrirModalNotificarATodos() {
  const dialogRef = this.dialog.open(NotificaciontComponent, {
    width: '500px'
  });

  dialogRef.afterClosed().subscribe(mensaje => {
    if (mensaje) {
      this.enviarNotificacionATodos(mensaje);
    }
  });
}

enviarNotificacionATodos(mensaje: string) {
  this.notificacionService.notificarATodos(mensaje).subscribe({
    next: () => {
      alert('✅ Notificación enviada a todos los usuarios');
    },
    error: (err) => {
      console.error('Error al enviar notificación global:', err);
      alert('❌ Error al enviar notificación a todos');
    }
  });
}

}
