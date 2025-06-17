import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService} from '../services/auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgFor,NgIf, DatePipe } from '@angular/common';

@Component({
  selector: 'app-reset-password',
  imports: [NgIf,FormsModule],
  templateUrl: './reset-password.component.html',
  styleUrl: './reset-password.component.scss'
})
export class ResetPasswordComponent {
token: string | null = null;
  newPassword = '';
  confirmPassword = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.token = this.route.snapshot.queryParamMap.get('token');
    if (!this.token) {
      alert('Token inválido o faltante.');
    }
  }
onSubmit() {
  if (!this.token) {
    alert('Token inválido o faltante.');
    return;
  }

  if (this.newPassword !== this.confirmPassword) {
    alert('Las contraseñas no coinciden.');
    return;
  }

  console.log('Enviando...', { token: this.token, newPassword: this.newPassword });

  this.authService.resetPassword(this.token, this.newPassword).subscribe({
    next: (response) => {
      console.log('Respuesta del servidor:', response);
      alert('Tu contraseña ha sido actualizada.');
      this.router.navigate(['/login']);
    },
    error: (error) => {
      console.error('Error al restablecer contraseña:', error);
      alert('Hubo un problema al actualizar tu contraseña.');
    }
  });
}
}

