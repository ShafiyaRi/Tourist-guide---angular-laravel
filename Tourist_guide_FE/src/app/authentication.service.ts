import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class AuthenticationService {
  // private apiUrl = 'http://localhost:8000';

  constructor() {}

  ngOnInit() {}

  // registerData(credentials: { email: string; password: string }) {
  //   return this.http.post<any>(`${this.apiUrl}/register`, credentials);
  // }

  // loginData(data: any) {
  //   return this.http.post<any>(`${this.apiUrl}/login`, data);
  // }
 isLoggedIn(): boolean {
    return !!localStorage.getItem('adminToken');
  }
}
