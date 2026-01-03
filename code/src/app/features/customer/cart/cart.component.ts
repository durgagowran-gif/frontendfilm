import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { CartService } from '../../../services/cart.service';
import { ApiService } from '../../../services/api.service';
import { RoleService } from '../../../services/role.service';
import { CartItem, RentalDto } from '../../../models';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {
  cart$: Observable<CartItem[]>;
  isProcessing = false;
  errorMessage = '';

  displayedColumns: string[] = ['film', 'rentalPeriod', 'daily', 'quantity', 'total', 'actions'];

  constructor(
    private cartService: CartService,
    private apiService: ApiService,
    private roleService: RoleService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.cart$ = this.cartService.cart$;
  }

  ngOnInit(): void {
  }

  getCartTotal(): Observable<number> {
    return this.cart$.pipe(
      map(items => items.reduce((total, item) => {
        const rentalDays = Math.ceil((item.returnDate.getTime() - item.rentalDate.getTime()) / (1000 * 60 * 60 * 24));
        return total + (item.film.rentalRate * rentalDays * item.quantity);
      }, 0))
    );
  }

  removeItem(filmId: number): void {
    this.cartService.removeFromCart(filmId);
    this.snackBar.open('Item removed from cart', 'Close', { duration: 2000 });
  }

  updateQuantity(filmId: number, quantity: number): void {
    this.cartService.updateQuantity(filmId, quantity);
  }

  getRentalDays(item: CartItem): number {
    return Math.ceil((item.returnDate.getTime() - item.rentalDate.getTime()) / (1000 * 60 * 60 * 24));
  }

  getItemTotal(item: CartItem): number {
    const days = this.getRentalDays(item);
    return item.film.rentalRate * days * item.quantity;
  }

  checkout(): void {
    const cartItems = this.cartService.getCart();
    if (cartItems.length === 0) {
      this.errorMessage = 'Cart is empty';
      return;
    }

    this.isProcessing = true;
    const user = this.roleService.getUser();
    if (!user) {
      this.errorMessage = 'User not logged in';
      this.isProcessing = false;
      return;
    }

    // Create rental for each item in cart
    const rentalRequests = cartItems.map(item => {
      const rentalDto: RentalDto = {
        inventoryId: 0, // In a real scenario, this would be fetched from inventory
        customerId: user.id,
        rentalDate: item.rentalDate.toISOString().split('T')[0],
        returnDate: item.returnDate.toISOString().split('T')[0]
      };
      return this.apiService.createRental(rentalDto);
    });

    // Execute all rental requests
    Promise.all(rentalRequests.map(req => req.toPromise()))
      .then(() => {
        this.cartService.clearCart();
        this.snackBar.open('Rental created successfully!', 'Close', { duration: 3000 });
        this.router.navigate(['/rentals']);
      })
      .catch(error => {
        this.errorMessage = 'Failed to create rental. Please try again.';
      })
      .finally(() => {
        this.isProcessing = false;
      });
  }

  continueShopping(): void {
    this.router.navigate(['/films']);
  }
}
