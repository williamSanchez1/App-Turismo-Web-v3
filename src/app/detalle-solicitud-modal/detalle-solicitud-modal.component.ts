import { Component,Inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';
import { GoogleMapsModule, MapInfoWindow, MapMarker } from '@angular/google-maps';
import { NgIf, DatePipe } from '@angular/common';
import { MAT_DIALOG_DATA,MatDialogRef } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field'
import { SolicitudService } from '../services/solicitud.service';


@Component({
  selector: 'app-detalle-solicitud-modal',
  templateUrl: './detalle-solicitud-modal.component.html',
  styleUrls: ['./detalle-solicitud-modal.component.scss'],
  standalone: true,
  imports: [
    MatDialogModule,
    CommonModule,
    MatButtonModule,
    MatSelectModule,
    FormsModule,
    GoogleMapsModule,
    MatFormFieldModule,
    DatePipe
  ]
})
export class DetalleSolicitudModalComponent {
  estado: 'aceptado' | 'rechazado' = 'aceptado';
  observacion: string = '';

  constructor(
    @Inject(MAT_DIALOG_DATA) public solicitud: any,
    private SolicitudService:SolicitudService,public dialogRef: MatDialogRef<DetalleSolicitudModalComponent>,
  ) {}

  onSubmit() {
    const payload = {
      solId: this.solicitud.solid,
      estado: this.estado,
      observacion: this.estado === 'rechazado' ? this.observacion : undefined
    };

    this.SolicitudService.reviewSolicitud(payload).subscribe({
      next: () => {
        alert('Solicitud procesada correctamente');
        this.dialogRef.close(true); // ✅ Devuelve true para indicar cambio
      },
      error: (err) => {
        console.error('Error al procesar solicitud:', err);
        alert('Hubo un problema al guardar los cambios.');
      }
    });
}
}
