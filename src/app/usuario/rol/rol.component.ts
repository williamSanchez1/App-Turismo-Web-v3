import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { Rol } from '../../models/Rol.model';

@Component({
  selector: 'app-rol',
  templateUrl: './rol.component.html',
  styleUrls: ['./rol.component.scss'],
  standalone: true,
  imports: [
    CommonModule,MatDialogModule,MatFormFieldModule,
    FormsModule,
    MatSelectModule,
    MatButtonModule
  ]
})
export class RolComponent {
  selectedRolId!: number;

  constructor(
    public dialogRef: MatDialogRef<RolComponent>,
    @Inject(MAT_DIALOG_DATA) public data: {
      userid: number;
      usernombre: string;
      rolnombre: string;
      roles: Rol[];
    }
  ) {}

  guardar() {
    if (this.selectedRolId) {
      this.dialogRef.close({ userId: this.data.userid, rolid: this.selectedRolId });
    }
  }

  cancelar() {
    this.dialogRef.close();
  }
}
