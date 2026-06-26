import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import { AuthenticateRequest, AuthenticateResponse } from '../models/auth.model';

const TOKEN_KEY = 'mouts-ambev-token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly apiUrl = `${environment.apiUrl}/Auth`;

  readonly currentUser = signal<AuthenticateResponse | null>(null);

  constructor(private readonly http: HttpClient) {
    const stored = localStorage.getItem(TOKEN_KEY);
    if (stored) {
      this.currentUser.set(JSON.parse(stored));
    }
  }

  login(request: AuthenticateRequest): Observable<ApiResponse<AuthenticateResponse>> {
    return this.http.post<ApiResponse<AuthenticateResponse>>(this.apiUrl, request).pipe(
      tap((response) => {
        if (response.data) {
          localStorage.setItem(TOKEN_KEY, JSON.stringify(response.data));
          this.currentUser.set(response.data);
        }
      })
    );
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    this.currentUser.set(null);
  }

  getToken(): string | null {
    return this.currentUser()?.token ?? null;
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }
}
