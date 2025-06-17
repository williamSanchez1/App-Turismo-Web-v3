import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import{Noticia} from '../models/noticia.model'
@Injectable({
  providedIn: 'root'
})
export class NoticiasService {

  constructor(private http: HttpClient) {}

  getNoticiasVigentes(): Observable<Noticia[]> {
    return this.http.get<Noticia[]>(`${environment.apiUrl}/noticia/vigentes`);
  }

  crearNoticia(formData: FormData): Observable<any> {
    return this.http.post<any>(`${environment.apiUrl}/noticia`, formData);
  }
  updateNoticia(noti_id: number, formData: FormData): Observable<any> {
    return this.http.put(`${environment.apiUrl}/noticia/${noti_id}`, formData);
  }

  eliminarNoticia(noti_id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${environment.apiUrl}/noticia/${noti_id}`);
  }
  eliminarImagen(noti_id: number, mul_id: number): Observable<any> {
    return this.http.delete(`${environment.apiUrl}/noticia/${noti_id}/imagenes/${mul_id}`);
  }
  eliminarNoticiaDefinitiva(noti_id: number): Observable<any> {
    return this.http.delete(`${environment.apiUrl}/noticia/definitiva/${noti_id}`);
  }

}
