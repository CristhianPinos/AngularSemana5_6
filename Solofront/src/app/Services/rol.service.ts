import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IRol } from '../interfases/irol';

@Injectable({
  providedIn: 'root',
})
export class RolService {
  private apiUrl = 'https://localhost:7112/api/Roles';

  constructor(private http: HttpClient) {}

  todos(): Observable<IRol[]> {
    return this.http.get<IRol[]>(this.apiUrl);
  }

  unRol(id: number): Observable<IRol> {
    return this.http.get<IRol>(`${this.apiUrl}/${id}`);
  }

  guardarRol(rol: IRol): Observable<IRol> {
    return this.http.post<IRol>(this.apiUrl, rol);
  }

  actualizarRol(rol: IRol): Observable<IRol> {
    return this.http.put<IRol>(`${this.apiUrl}/${rol.id}`, rol);
  }

  eliminarRol(id: number): Observable<number> {
    return this.http.delete<number>(`${this.apiUrl}/${id}`);
  }
}