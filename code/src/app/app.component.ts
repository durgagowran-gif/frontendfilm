import { Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatSidenav } from '@angular/material/sidenav';
import { RoleService } from './services/role.service';
import { CartService } from './services/cart.service';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  @ViewChild('sidenav') sidenav!: MatSidenav;

  isLoggedIn$: Observable<boolean>;
  cartCount$: Observable<number>;
  user$ : Observable<any>;

  constructor(
    public roleService: RoleService,
    private cartService: CartService,
    private router: Router
  ) {
    this.isLoggedIn$ = this.roleService.user$.pipe(
      map(user => !!user)
    );
    this.cartCount$ = this.cartService.cart$.pipe(
      map(items => items.reduce((count, item) => count + item.quantity, 0))
    );
    this.user$ = this.roleService.user$;
  }

  get userRole() {
    return this.roleService.getRole();
  }

  logout(): void {
    this.roleService.logout();
    this.cartService.clearCart();
    this.router.navigate(['/login']);
    if (this.sidenav) {
      this.sidenav.close();
    }
  }
}
