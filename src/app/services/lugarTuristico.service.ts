

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LugarTuristico } from '../models/lugarturistico.model';
import { environment } from '../../environments/environment';
@Injectable({
  providedIn: 'root'
})
export class LugarTuristicoService {
  constructor(private http: HttpClient) {}

  getLugaresTuristicos(): Observable<LugarTuristico[]> {
    return this.http.get<LugarTuristico[]>(`${environment.apiUrl}/lugarTT?lang=es`);
  }

  asignarCalificacionAdmin(lutuid: number, calificacion: number): Observable<any> {
    return this.http.put(`${environment.apiUrl}/calificaciones/${lutuid}/calificacion-admin`, {
      calificacion
    });
  }
   eliminarCalificacion(lutuid: number): Observable<any> {
    return this.http.delete(`${environment.apiUrl}/calificaciones/${lutuid}/calificacion-admin`);
  }
}
