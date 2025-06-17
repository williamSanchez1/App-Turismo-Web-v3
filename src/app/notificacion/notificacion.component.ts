import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef,MatDialogModule } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { NgIf, DatePipe } from '@angular/common';

@Component({
  selector: 'app-notificacion',
  templateUrl: './notificacion.component.html',
  styleUrls: ['./notificacion.component.scss'],
  standalone: true,
  imports: [
    FormsModule,MatDialogModule
  ]
})
export class NotificacionComponent {
  mensaje = '';
  userId!: number;

  constructor(
    public dialogRef: MatDialogRef<NotificacionComponent>,
    @Inject(MAT_DIALOG_DATA) data: any
  ) {
    this.userId = data.userId;
  }

  onEnviar() {
    if (this.mensaje.trim()) {
      this.dialogRef.close({ userId: this.userId, mensaje: this.mensaje });
    }
  }

  onCancel() {
    this.dialogRef.close();
  }
}
