import { Injectable, signal } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { User, Role, AuthResponse } from '../models';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();
  
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();
  
  private tokenSignal = signal<string | null>(null);

  constructor() {
    this.loadUserFromStorage();
  }

  private loadUserFromStorage(): void {
    const token = localStorage.getItem('auth_token');
    const userJson = localStorage.getItem('current_user');
    
    if (token && userJson) {
      try {
        const user = JSON.parse(userJson);
        this.tokenSignal.set(token);
        this.currentUserSubject.next(user);
        this.isAuthenticatedSubject.next(true);
      } catch (e) {
        this.logout();
      }
    }
  }

  signIn(email: string, password: string, role: Role): Observable<AuthResponse> {
    // Simulate API call
    return new Observable((observer) => {
      setTimeout(() => {
        const mockUser: User = {
          id: Math.floor(Math.random() * 10000),
          email,
          username: email.split('@')[0],
          role,
          firstName: 'John',
          lastName: 'Doe',
          createdAt: new Date(),
        };

        const response: AuthResponse = {
          token: 'mock-jwt-token-' + Math.random().toString(36).substr(2, 9),
          user: mockUser,
        };

        this.setSession(response);
        observer.next(response);
        observer.complete();
      }, 800);
    });
  }

  private setSession(response: AuthResponse): void {
    const token = response.token;
    const user = response.user;

    localStorage.setItem('auth_token', token);
    localStorage.setItem('current_user', JSON.stringify(user));

    this.tokenSignal.set(token);
    this.currentUserSubject.next(user);
    this.isAuthenticatedSubject.next(true);
  }

  logout(): void {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('current_user');
    
    this.tokenSignal.set(null);
    this.currentUserSubject.next(null);
    this.isAuthenticatedSubject.next(false);
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  getToken(): string | null {
    return this.tokenSignal();
  }

  isAuthenticated(): boolean {
    return this.isAuthenticatedSubject.value;
  }

  hasRole(role: Role): boolean {
    const currentUser = this.getCurrentUser();
    return currentUser?.role === role;
  }

  isCustomer(): boolean {
    return this.hasRole(Role.CUSTOMER);
  }

  isStaff(): boolean {
    return this.hasRole(Role.STAFF);
  }
}
