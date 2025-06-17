import { Component,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgIf,NgFor, DatePipe } from '@angular/common';

//import { IonHeader, IonButton, IonInput } from "@ionic/angular;

import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialog } from '@angular/material/dialog';



import { CalificacionPendiente } from '../../models/Solicitud.model';
import { SolicitudService } from '../../services/solicitud.service';
import { map } from 'rxjs/operators';


@Component({
  selector: 'app-solresenias',
  imports: [NgIf,NgFor,MatIconModule,
    MatSidenavModule,CommonModule,
    FormsModule,
    DatePipe,
    MatToolbarModule,
    MatListModule,
    MatButtonModule,
    MatCardModule,
    RouterModule,
    MatProgressSpinnerModule,
    ],
  templateUrl: './solresenias.component.html',
  styleUrl: './solresenias.component.scss'
})
export class SolreseniasComponent implements OnInit {
calificaciones: CalificacionPendiente[] = [];
loading = true;

  isLoading = true;
  error = '';
  motivoRechazo: { [key: number]: string } = {}; // Almacena motivos por ID
  mensajeExito = '';
  mensajeError = '';


  constructor(private calificacionService: SolicitudService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.cargarSolicitudes();
  }

  cargarSolicitudes() {
    this.loading = true;
    this.calificacionService.getCalificacionesPendientes().subscribe(
  (data) => {
    console.log('TIPO DE DATO RECIBIDO:', typeof data); // Debe ser 'object'
    console.log('DATO RECIBIDO:', data); // Mira su estructura real
    this.calificaciones = data;
    this.loading = false;
  },

      (error) => {
        console.error('Error al cargar calificaciones:', error);
        this.error = 'No se pudieron cargar las reseñas.';
        this.loading = false;
      }
    );
  }
aceptarRese(calid: number) {
  if (confirm(`¿Estás seguro de aceptar esta reseña? ID: ${calid}`)) {
    this.mensajeExito = '';
    this.mensajeError = '';

    const payload = {
  calid,
  decision: 'aceptar' as const, // ✅ Le decimos a TS que es literal
};

    console.log('✅ Enviando al backend:', payload); // 👈 Aquí ves el objeto que mandas

    this.calificacionService.revisarCalificacion(payload).subscribe({
      next: () => {
        this.mensajeExito = 'La reseña fue aceptada exitosamente.';
        this.calificaciones = this.calificaciones.filter(c => c.calid !== calid);
      },
      error: (err) => {
        console.error('❌ Error al aceptar reseña:', err);
        this.mensajeError = 'No se pudo aceptar la reseña. Inténtalo nuevamente.';
      }
    });
  }
}

rechazarRese(calid: number) {
  const razon = this.motivoRechazo[calid]?.trim();

  if (!razon) {
    alert('Por favor, ingresa una razón para rechazar la reseña.');
    return;
  }

  if (confirm(`¿Estás seguro de rechazar esta reseña? ID: ${calid}`)) {
    this.mensajeExito = '';
    this.mensajeError = '';

    const payload = {
      calid,
      decision: 'rechazar' as const,
      razonRechazo: razon
    };

    console.log('✅ Enviando al backend:', payload); // 👈 También ves esto

    this.calificacionService.revisarCalificacion(payload).subscribe({
      next: () => {
        this.mensajeExito = 'La reseña fue rechazada exitosamente.';
        this.calificaciones = this.calificaciones.filter(c => c.calid !== calid);
        delete this.motivoRechazo[calid]; // Limpiar el campo
      },
      error: (err) => {
        console.error('❌ Error al rechazar reseña:', err);
        this.mensajeError = 'No se pudo rechazar la reseña. Inténtalo nuevamente.';
      }
    });
  }
}
  //estilo:
  getStars(rating: number) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push({ filled: i <= rating });
  }
  return stars;
}

}
