import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Categoria } from '../models/categoria.model';

@Injectable({
  providedIn: 'root'
})
export class CategoriaService {

  constructor(private http: HttpClient) {}

   // Obtener todas las categorías
  getCategorias(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(`${environment.apiUrl}/categoria`);
  }

  // Crear categoría
  crearCategoria(data: any): Observable<Categoria> {
    return this.http.post<Categoria>(`${environment.apiUrl}/categoria`, data);
  }

  // Actualizar categoría
  actualizarCategoria(catid: number, data: any): Observable<Categoria> {
    return this.http.put<Categoria>(`${environment.apiUrl}/categoria/${catid}`, data);
  }

  // Eliminar / desactivar categoría
  eliminarCategoria(catid: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${environment.apiUrl}/eliminarcat/${catid}`);
  }

  // Opcional: obtener solo categorías principales
  getCategoriasPrincipales(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(`${environment.apiUrl}/categoria/principal`);
  }
}
