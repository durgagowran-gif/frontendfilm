import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { UserRole, User } from '../models';

@Injectable({
  providedIn: 'root'
})
export class RoleService {
  private readonly STORAGE_KEY = 'filmRental_user';
  private readonly ROLE_KEY = 'filmRental_role';

  private userSubject = new BehaviorSubject<User | null>(this.getUserFromStorage());
  private roleSubject = new BehaviorSubject<UserRole | null>(this.getRoleFromStorage());

  public user$ = this.userSubject.asObservable();
  public role$ = this.roleSubject.asObservable();

  constructor() {}

  setUser(user: User): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(user));
    this.userSubject.next(user);
    this.setRole(user.role);
  }

  setRole(role: UserRole): void {
    localStorage.setItem(this.ROLE_KEY, role);
    this.roleSubject.next(role);
  }

  getUser(): User | null {
    return this.userSubject.value;
  }

  getRole(): UserRole | null {
    return this.roleSubject.value;
  }

  hasRole(role: UserRole): boolean {
    return this.getRole() === role;
  }

  isLoggedIn(): boolean {
    return this.getUser() !== null;
  }

  logout(): void {
    localStorage.removeItem(this.STORAGE_KEY);
    localStorage.removeItem(this.ROLE_KEY);
    this.userSubject.next(null);
    this.roleSubject.next(null);
  }

  private getUserFromStorage(): User | null {
    const user = localStorage.getItem(this.STORAGE_KEY);
    return user ? JSON.parse(user) : null;
  }

  private getRoleFromStorage(): UserRole | null {
    return localStorage.getItem(this.ROLE_KEY) as UserRole | null;
  }
}
