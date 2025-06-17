import { Component } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule,ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatDialogModule } from '@angular/material/dialog';


import { MatInputModule } from '@angular/material/input';

// Otros

@Component({
  selector: 'app-notificaciont',
  imports: [MatInputModule,MatFormFieldModule,FormsModule,CommonModule,MatDialogModule],
  templateUrl: './notificaciont.component.html',
  styleUrl: './notificaciont.component.scss'
})
export class NotificaciontComponent {

mensaje: string = '';

constructor(public dialogRef: MatDialogRef<NotificaciontComponent>) {}

onEnviar(): void {
  if (this.mensaje.trim()) {
    this.dialogRef.close(this.mensaje);
  }
}

onCancel(): void {
  this.dialogRef.close();
}
}
