import { Injectable } from '@angular/core';
import { Router, CanActivateFn, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { BackendAuthService } from '../services/backend-auth.service';

export const authGuard: CanActivateFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  const authService = new BackendAuthService(null as any);
  const router = new Router();

  if (authService.isAuthenticated()) {
    return true;
  }

  router.navigate(['/sign-in']);
  return false;
};

@Injectable({
  providedIn: 'root',
})
export class AuthGuardService {
  constructor(
    private authService: BackendAuthService,
    private router: Router
  ) {}

  canActivate(): boolean {
    if (this.authService.isAuthenticated()) {
      return true;
    }

    this.router.navigate(['/sign-in']);
    return false;
  }
}
