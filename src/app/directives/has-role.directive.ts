import { Directive, Input, TemplateRef, ViewContainerRef, OnInit } from '@angular/core';
import { BackendAuthService } from '../services/backend-auth.service';
import { Role } from '../models';

type RoleType = Role | 'CUSTOMER' | 'STAFF' | string;

@Directive({
  selector: '[appHasRole]',
  standalone: true,
})
export class HasRoleDirective implements OnInit {
  private requiredRole: RoleType = '';

  @Input()
  set appHasRole(role: RoleType) {
    this.requiredRole = role;
    this.updateView();
  }

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef,
    private authService: BackendAuthService
  ) {}

  ngOnInit(): void {
    this.authService.getUserRole$().subscribe(() => {
      this.updateView();
    });
  }

  private updateView(): void {
    const userRole = this.authService.getUserRole();
    const hasRole = userRole && userRole === this.requiredRole;

    this.viewContainer.clear();
    if (hasRole) {
      this.viewContainer.createEmbeddedView(this.templateRef);
    }
  }
}
