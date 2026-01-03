import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { CartItem, Film } from '../models';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly STORAGE_KEY = 'filmRental_cart';

  private cartSubject = new BehaviorSubject<CartItem[]>(this.getCartFromStorage());
  public cart$ = this.cartSubject.asObservable();

  constructor() {}

  addToCart(film: Film, quantity: number, rentalDate: Date, returnDate: Date): void {
    const currentCart = this.cartSubject.value;
    const existingItem = currentCart.find(item => item.film.filmId === film.filmId);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      currentCart.push({
        film,
        quantity,
        rentalDate,
        returnDate
      });
    }

    this.updateCart(currentCart);
  }

  removeFromCart(filmId: number): void {
    const currentCart = this.cartSubject.value.filter(item => item.film.filmId !== filmId);
    this.updateCart(currentCart);
  }

  updateQuantity(filmId: number, quantity: number): void {
    const currentCart = this.cartSubject.value;
    const item = currentCart.find(i => i.film.filmId === filmId);

    if (item) {
      if (quantity <= 0) {
        this.removeFromCart(filmId);
      } else {
        item.quantity = quantity;
        this.updateCart(currentCart);
      }
    }
  }

  getCart(): CartItem[] {
    return this.cartSubject.value;
  }

  getCartTotal(): number {
    return this.cartSubject.value.reduce((total, item) => {
      return total + (item.film.rentalRate * item.quantity);
    }, 0);
  }

  getCartCount(): number {
    return this.cartSubject.value.reduce((count, item) => count + item.quantity, 0);
  }

  clearCart(): void {
    this.updateCart([]);
  }

  private updateCart(cart: CartItem[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(cart));
    this.cartSubject.next(cart);
  }

  private getCartFromStorage(): CartItem[] {
    const cart = localStorage.getItem(this.STORAGE_KEY);
    if (!cart) return [];
    try {
      return JSON.parse(cart);
    } catch {
      return [];
    }
  }
}
