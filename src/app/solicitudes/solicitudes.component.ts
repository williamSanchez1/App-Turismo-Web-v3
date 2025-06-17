import { Component } from '@angular/core';
import { SolicitudService } from '../services/solicitud.service';
import { Solicitud } from '../models/Solicitud.model';
import { FormsModule,ReactiveFormsModule } from '@angular/forms'; // 👈 Importa FormsModule
import { CommonModule } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { DetalleSolicitudModalComponent } from '../detalle-solicitud-modal/detalle-solicitud-modal.component';
import { NgIf, DatePipe } from '@angular/common';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-solicitudes',
  templateUrl: './solicitudes.component.html',
  styleUrls: ['./solicitudes.component.scss'],
  standalone: true,
  imports: [
    FormsModule,CommonModule, NgIf,
    DatePipe, MatSidenavModule,
    MatToolbarModule,
    MatListModule,
    RouterModule,
    MatIconModule
  ]
})

export class SolicitudesComponent {
  solicitudes: Solicitud[] = [];
  selectedSolicitud: Solicitud | null = null;
  estado: 'aceptado' | 'rechazado' = 'aceptado';
  observacion: string = '';
  mensajeExito: string = '';
  mensajeError: string = '';

  constructor(private dialog: MatDialog,private solicitudService: SolicitudService) {}

  ngOnInit(): void {
    this.cargarSolicitudes();
  }

  cargarSolicitudes() {
    this.solicitudService.getSolicitudesPendientes().subscribe({
      next: (data) => {
        this.solicitudes = data;
      },
      error: (err) => {
        console.error('Error al obtener solicitudes:', err);
        this.mensajeError = 'No se pudieron cargar las solicitudes. ';
        if (err.status === 401) {
          this.mensajeError += 'Token inválido o sesión expirada.';
        } else if (err.status === 403) {
          this.mensajeError += 'Acceso denegado: no tienes permisos suficientes.';
        } else {
          this.mensajeError += 'Verifica tu conexión.';
        }
      }
    });
  }
  abrirModal(solicitud: any) {
    const dialogRef = this.dialog.open(DetalleSolicitudModalComponent, {
      data: solicitud,
      width: '700px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.cargarSolicitudes(); // ✅ Recarga la lista si se hizo algún cambio
      }
    });
  }



}
