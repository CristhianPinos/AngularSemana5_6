/*import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UsuariosService {
  private readonly rutaAPI = 'https://localhost:7112/api/Usuarios';
  constructor(private http: HttpClient) {}

  login(email: string, pwd: string): Observable<any> {
    return this.http.post(this.rutaAPI + '/login', { email, pwd }, { withCredentials: true });
  }

  validateSession(): Observable<any> {
    return this.http.get(this.rutaAPI + '/validate', { withCredentials: true });
  }

  logout(): void {
    document.cookie = 'username=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;';
  }
} */