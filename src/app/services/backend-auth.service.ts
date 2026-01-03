import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap, map } from 'rxjs/operators';
import { BackendApiService } from './backend-api.service';
import { LoginResponse } from '../models/backend.models';
import { Role } from '../models';

@Injectable({
  providedIn: 'root',
})
export class BackendAuthService {
  private currentUser$ = new BehaviorSubject<LoginResponse | null>(null);
  private userRole$ = new BehaviorSubject<Role | null>(null);
  private isAuthenticated$ = new BehaviorSubject<boolean>(false);

  constructor(private backendApi: BackendApiService) {
    this.loadCurrentUser();
  }

  // Sign in with backend credentials
  signIn(username: string, password: string, role: Role): Observable<LoginResponse> {
    return this.backendApi.login({ username, password }).pipe(
      tap((response) => {
        this.currentUser$.next(response);
        this.userRole$.next(role);
        this.isAuthenticated$.next(true);
        localStorage.setItem('userRole', role);
      })
    );
  }

  // Sign out
  signOut(): void {
    this.currentUser$.next(null);
    this.userRole$.next(null);
    this.isAuthenticated$.next(false);
    localStorage.removeItem('userRole');
    this.backendApi.logout();
  }

  // Get current user
  getCurrentUser(): LoginResponse | null {
    return this.currentUser$.value;
  }

  getCurrentUser$(): Observable<LoginResponse | null> {
    return this.currentUser$.asObservable();
  }

  // Get user role
  getUserRole(): Role | null {
    return this.userRole$.value;
  }

  getUserRole$(): Observable<Role | null> {
    return this.userRole$.asObservable();
  }

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return this.isAuthenticated$.value;
  }

  getIsAuthenticated$(): Observable<boolean> {
    return this.isAuthenticated$.asObservable();
  }

  // Check if user has specific role
  hasRole(role: Role): boolean {
    return this.userRole$.value === role;
  }

  // Load user from local storage
  private loadCurrentUser(): void {
    const storedUser = localStorage.getItem('currentUser');
    const storedRole = localStorage.getItem('userRole');

    if (storedUser && storedRole) {
      try {
        const user = JSON.parse(storedUser);
        const role = storedRole as Role;
        this.currentUser$.next(user);
        this.userRole$.next(role);
        this.isAuthenticated$.next(true);
      } catch (error) {
        console.error('Failed to load user from storage:', error);
        localStorage.removeItem('currentUser');
        localStorage.removeItem('userRole');
      }
    }
  }
}
