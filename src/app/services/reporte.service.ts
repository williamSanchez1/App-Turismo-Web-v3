import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ReporteCalificaciones,ReportePopulares } from '../models/reportes';

@Injectable({
  providedIn: 'root'
})
export class ReporteService {

  constructor(private http: HttpClient) {}

  obtenerPromedioCalificaciones(): Observable<{ message: string, reporte: ReporteCalificaciones[] }> {
    return this.http.get<{ message: string, reporte: ReporteCalificaciones[] }>(
      `${environment.apiUrl}/reportes/promedio-calificaciones`
    );
  }
  getLugaresPopulares(): Observable<{ message: string; reporte: ReportePopulares[] }> {
    return this.http.get<{ message: string; reporte: ReportePopulares[] }>(
      `${environment.apiUrl}/reportes/populares/visitas`
    );
  }
}
