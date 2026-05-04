import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { AuthenticationResponse, User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/api/auth';

  constructor(private http: HttpClient) {}

  register(user: User): Observable<AuthenticationResponse> {
    return this.http.post<AuthenticationResponse>(`${this.apiUrl}/register`, user).pipe(
      tap(res => this.setSession(res.token))
    );
  }

  login(credentials: any): Observable<AuthenticationResponse> {
    return this.http.post<AuthenticationResponse>(`${this.apiUrl}/login`, credentials).pipe(
      tap(res => this.setSession(res.token))
    );
  }
  getUserProfile() {
    // L' Interceptor va automatiquement ajouter le token "Bearer ..." à cette requête !
    return this.http.get('http://localhost:8080/api/users/me');
  }
  private setSession(token: string) {
    localStorage.setItem('id_token', token);
  }

  logout() {
    localStorage.removeItem('id_token');
  }

  public isLoggedIn() {
    return !!localStorage.getItem('id_token');
  }
}
