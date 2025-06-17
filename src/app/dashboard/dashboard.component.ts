import { Component, Inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { ChartModule } from 'primeng/chart';
import { NgIf, DatePipe } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { MatDialogModule } from '@angular/material/dialog';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  standalone: true,
  imports: [
    MatSidenavModule, MatIconModule, ChartModule, MatDialogModule, MatButtonModule,
    MatToolbarModule, NgIf,
    MatListModule, RouterModule
  ]
})
export class DashboardComponent {
  user: any;

  constructor(
    public authService: AuthService,
    private router: Router,
    public dialog: MatDialog // Esto es lo que necesitas para usar el diálogo
  ) {
    this.user = this.authService.getUser();
  }

  mostrarSubmenu = false;

  toggleSubmenu() {
    this.mostrarSubmenu = !this.mostrarSubmenu;
  }
  mostrarSubmenu2 = false;

  toggleSubmenu2() {
    this.mostrarSubmenu2 = !this.mostrarSubmenu2;
  }

  logout() {
    const dialogRef = this.dialog.open(ConfirmDialog, {
      width: '300px',
      data: {
        message: '¿Está seguro de que desea cerrar sesión?'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === true) {
        this.authService.logout();
        this.router.navigate(['/login']);
      }
    });
  }
}

// Confirm Dialog Component
@Component({
  selector: 'confirm-dialog',
  template: `
    <h2 mat-dialog-title>Confirmación</h2>
    <mat-dialog-content>{{ data.message }}</mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button (click)="onNoClick()">No</button>
      <button mat-button color="warn" (click)="onYesClick()">Sí</button>
    </mat-dialog-actions>
  `,
  standalone: true,
  imports: [MatDialogModule, MatButtonModule]
})
export class ConfirmDialog {
  constructor(
    public dialogRef: MatDialogRef<ConfirmDialog>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  onNoClick(): void {
    this.dialogRef.close(false);
  }

  onYesClick(): void {
    this.dialogRef.close(true);
  }
}
