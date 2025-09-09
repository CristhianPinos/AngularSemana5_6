import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly apiUrl = 'https://localhost:7112/api/Usuarios';
  private currentUserSubject = new BehaviorSubject<any>(null);
  public currentUser = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {}

  login(email: string, password: string): Observable<any> {
  console.log('Attempting login with:', { email, password });
  
  return this.http.post(`${this.apiUrl}/login`, { email, password }, { 
    withCredentials: true 
  }).pipe(
    tap((response: any) => {
      console.log('Login successful, user data:', response);
      this.currentUserSubject.next(response);
    }),
    catchError((error) => {
      console.error('Login error:', error);
      throw error;
    })
  );
}

verificarSesion(): Observable<any> {
  console.log('Verifying session...');
  
  return this.http.get(`${this.apiUrl}/verificar-sesion`, { 
    withCredentials: true 
  }).pipe(
    tap((response: any) => {
      console.log('Session verification successful:', response);
      this.currentUserSubject.next(response);
    }),
    catchError((error) => {
      console.error('Session verification failed:', error);
      this.currentUserSubject.next(null);
      throw error;
    })
  );
}

  logout(): Observable<any> {
    return this.http.post(`${this.apiUrl}/logout`, {}, { 
      withCredentials: true 
    }).pipe(
      tap(() => {
        this.currentUserSubject.next(null);
      })
    );
  }

  getCurrentUser(): any {
    return this.currentUserSubject.value;
  }

  isAuthenticated(): boolean {
    return this.currentUserSubject.value !== null;
  }
}