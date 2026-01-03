import { Injectable } from '@angular/core';
import { Router, ActivatedRouteSnapshot, RouterStateSnapshot, CanActivateFn } from '@angular/router';
import { BackendAuthService } from '../services/backend-auth.service';
import { Role } from '../models';

@Injectable({
  providedIn: 'root',
})
export class RoleGuardService {
  constructor(
    private authService: BackendAuthService,
    private router: Router
  ) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    const requiredRole = route.data['role'] as Role;

    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/sign-in']);
      return false;
    }

    // Check if user has the required role
    if (this.authService.hasRole(requiredRole)) {
      return true;
    }

    // Redirect to home if user doesn't have the required role
    this.router.navigate(['/home']);
    return false;
  }
}

export const roleGuard = (role: Role): CanActivateFn => {
  return (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
    const authService = new BackendAuthService(null as any);
    const router = new Router();

    if (!authService.isAuthenticated()) {
      router.navigate(['/sign-in']);
      return false;
    }

    if (authService.hasRole(role)) {
      return true;
    }

    router.navigate(['/home']);
    return false;
  };
};
