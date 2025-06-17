import { Injectable } from '@angular/core';
import { HttpClient,HttpHeaders } from '@angular/common/http';

import { tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Observable, BehaviorSubject } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private tokenKey = 'token';
  private userKey = 'user';
  private authStatus = new BehaviorSubject<boolean>(this.isAuthenticated());

  constructor(private http: HttpClient) {}

  login(credentials: { usernombre: string; userpassword: string }): Observable<any> {
    return this.http.post(`${environment.apiUrl}/login2`, credentials).pipe(
      tap((response: any) => {
        if (response.token) {
          localStorage.setItem(this.tokenKey, response.token);
          localStorage.setItem(this.userKey, JSON.stringify(response.usuario));
          this.authStatus.next(true);
        }
      })
    );
  }

  logout(): void {
    const token = this.getToken();

    if (token) {
      const headers = new HttpHeaders({
        'Authorization': `Bearer ${token}`
      });

      this.http.post(`${environment.apiUrl}/cerrar-sesion`, {}, { headers }).subscribe({
        next: () => this.clearAuthData(),
        error: () => this.clearAuthData() // También limpiar si hay error
      });
    } else {
      this.clearAuthData();
    }
  }

  clearAuthData(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
    this.authStatus.next(false);
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getUser(): any {
    const user = localStorage.getItem(this.userKey);
    return user ? JSON.parse(user) : null;
  }

  getUserId(): number | null {
    const user = this.getUser();
    return user ? user.userid : null;
  }

  getAuthStatus(): Observable<boolean> {
    return this.authStatus.asObservable();
  }
  resetPassword(token: string, newPassword: string): Observable<any> {
    return this.http.post(`${environment.apiUrl}/reset-password`, { token, newPassword });
  }

 // Obtener datos del usuario logueado
  getProfile(): Observable<any> {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.getToken()}`
    });
    return this.http.get(`${environment.apiUrl}/usuarioDataAdmin`, { headers });
  }

  // Actualizar datos del usuario
  updateProfile(data: any): Observable<any> {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.getToken()}`
    });
    return this.http.put(`${environment.apiUrl}/usuarioDataAdmin`, data, { headers });
  }



}

