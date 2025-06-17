import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { AlertController } from '@ionic/angular';
import { NgIf, DatePipe } from '@angular/common';

@Component({
  selector: 'app-profile',
  imports: [ CommonModule, FormsModule,NgIf],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent implements OnInit {
 profile: any = {};
  editMode = false;

  // Campos del formulario
  userNombre: string = '';
  userPassword: string = '';
  currentPassword: string = '';
  perCorreo: string = '';
  perNombre: string = '';
  perApellido: string = '';
  perEdad: Date = new Date();
  perDireccion: string = '';
  perTelefono: string = '';

  error: string | null = null;
  success: string | null = null;

  constructor(private authService: AuthService) {}

  ngOnInit() {
    this.loadProfile();
  }

  async loadProfile() {
    try {
      this.profile = await this.authService.getProfile().toPromise();
      this.fillFormFromProfile();
    } catch (error) {
      console.error('Error al cargar perfil:', error);
      this.showError('No se pudo cargar el perfil.');
    }
  }

  fillFormFromProfile() {
    this.userNombre = this.profile.usernombre;
    this.perCorreo = this.profile.percorreo || '';
    this.perNombre = this.profile.pernombre || '';
    this.perApellido = this.profile.perapellido || '';
    this.perEdad = this.profile.peredad ? new Date(this.profile.peredad) : new Date();
    this.perDireccion = this.profile.perdireccion || '';
    this.perTelefono = this.profile.pertelefono || '';
  }

async saveProfile() {
  try {
    // Aseguramos que perEdad sea un objeto Date válido
    let edadValida: Date;

    if (this.perEdad instanceof Date) {
      edadValida = this.perEdad;
    } else if (typeof this.perEdad === 'string') {
      edadValida = new Date(this.perEdad); // Ejemplo: "2024-06-15"
    } else {
      throw new Error('Fecha inválida');
    }

    const payload: any = {
      userNombre: this.userNombre,
      userPassword: this.userPassword,
      currentPassword: this.currentPassword,
      perCorreo: this.perCorreo,
      perNombre: this.perNombre,
      perApellido: this.perApellido,
      perEdad: edadValida.toISOString(),
      perDireccion: this.perDireccion,
      perTelefono: this.perTelefono,
    };

    const response = await this.authService.updateProfile(payload).toPromise();
    this.showSuccess('Perfil actualizado correctamente.');
    this.editMode = false;
  } catch (error: any) {
    console.error('Error al actualizar perfil:', error);
    this.showError(error.message || 'No se pudo actualizar el perfil.');
  }
}

  showError(message: string) {
    this.error = message;
    this.success = null;
    setTimeout(() => {
      this.error = null;
    }, 5000);
  }

  showSuccess(message: string) {
    this.success = message;
    this.error = null;
    setTimeout(() => {
      this.success = null;
    }, 5000);
  }
}
