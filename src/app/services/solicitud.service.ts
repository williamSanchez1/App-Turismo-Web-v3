// services/solicitud.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Solicitud,CalificacionPendiente,EventoPendiente } from '../models/Solicitud.model';
import { MultimediaPendiente,AprobarRechazarRequest, } from '../models/multimedia.model';
@Injectable({
  providedIn: 'root'
})
export class SolicitudService {

  constructor(private http: HttpClient) {}
  //reseñas
 getCalificacionesPendientes(): Observable<CalificacionPendiente[]> {
    return this.http.get<CalificacionPendiente[]>(
      `${environment.apiUrl}/calificaciones/pendientes`
    );
  }
   revisarCalificacion(payload: { calid: number; decision: 'aceptar' | 'rechazar'; razonRechazo?: string }): Observable<any> {
    const url = `${environment.apiUrl}/calificaciones/${payload.calid}/revisar`;
    const body = {
      decision: payload.decision,
      ...(payload.razonRechazo && { razonRechazo: payload.razonRechazo })
    };
    return this.http.put(url, body);
  }
  //solicitudes a lugares turisticos, tabla de solicitudes
  getSolicitudesPendientes(): Observable<Solicitud[]> {
    return this.http.get<Solicitud[]>(`${environment.apiUrl}/solicitudes/pendientes`);
  }

  reviewSolicitud(data: { solId: number; estado: string; observacion?: string }): Observable<any> {
    return this.http.put(`${environment.apiUrl}/solicitudes/review`, data);
  }

  getMultimediaPendientes(): Observable<MultimediaPendiente[]> {
    return this.http.get<MultimediaPendiente[]>(`${environment.apiUrl}/multimedia/pendientes`);
  }

   aprobarMultimedia(mul_id: number): Observable<any> {
    const url = `${environment.apiUrl}/multimedia/${mul_id}/aprobar`;
    return this.http.put(url, {});
  }

  rechazarMultimedia(mul_id: number, motivo: string): Observable<any> {
    const url = `${environment.apiUrl}/multimedia/${mul_id}/rechazar`;
    return this.http.put(url, { motivoRechazo: motivo });
  }
//eventos
  getEventosPendientes(): Observable<EventoPendiente[]> {
    return this.http.get<EventoPendiente[]>(`${environment.apiUrl}/evento/pendientes`);
  }

  aprobarEvento(eve_id: number): Observable<any> {
    return this.http.put(`${environment.apiUrl}/evento/${eve_id}/aprobar`, {});
  }

  rechazarEvento(eve_id: number, motivo: string): Observable<any> {
    return this.http.put(`${environment.apiUrl}/evento/${eve_id}/rechazar`, {
      motivoRechazo: motivo
    });
  }


}
