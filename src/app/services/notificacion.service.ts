import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NotificacionService {
  constructor(private http: HttpClient) {}

  enviarNotificacion(userId: number, mensaje: string) {
    return this.http.post(`${environment.apiUrl}/notificaciones`, {
      userId,
      mensaje
    });
  }
   // Nuevo método para notificar a todos
   notificarATodos(mensaje: string): Observable<any> {
    return this.http.post(`${environment.apiUrl}/notificar-a-todos`, { mensaje });
  }
}
