import { Injectable } from '@angular/core';
import { Router, CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { RoleService } from '../services/role.service';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate {
  constructor(
    private roleService: RoleService,
    private router: Router
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean {
    const requiredRole = route.data['role'];

    if (!requiredRole) {
      return true;
    }

    const currentRole = this.roleService.getRole();

    if (currentRole === requiredRole) {
      return true;
    }

    // Redirect to login if not authorized
    this.router.navigate(['/login']);
    return false;
  }
}
