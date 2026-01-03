import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Rental, RentalRequest } from '../models';

@Injectable({
  providedIn: 'root',
})
export class RentalService {
  private mockRentals: Rental[] = [
    {
      id: 1,
      filmId: 1,
      customerId: 1,
      rentalDate: new Date(new Date().setDate(new Date().getDate() - 7)),
      dueDate: new Date(new Date().setDate(new Date().getDate() + 3)),
      status: 'ACTIVE',
      rentalPrice: 4.99,
    },
    {
      id: 2,
      filmId: 2,
      customerId: 1,
      rentalDate: new Date(new Date().setDate(new Date().getDate() - 14)),
      dueDate: new Date(new Date().setDate(new Date().getDate() - 7)),
      returnDate: new Date(new Date().setDate(new Date().getDate() - 6)),
      status: 'RETURNED',
      rentalPrice: 3.99,
    },
  ];

  constructor() {}

  getRentalsByCustomer(customerId: number): Observable<Rental[]> {
    return new Observable((observer) => {
      setTimeout(() => {
        const rentals = this.mockRentals.filter((r) => r.customerId === customerId);
        observer.next(rentals);
        observer.complete();
      }, 300);
    });
  }

  getAllRentals(): Observable<Rental[]> {
    return new Observable((observer) => {
      setTimeout(() => {
        observer.next([...this.mockRentals]);
        observer.complete();
      }, 300);
    });
  }

  getRentalById(id: number): Observable<Rental | undefined> {
    return new Observable((observer) => {
      setTimeout(() => {
        const rental = this.mockRentals.find((r) => r.id === id);
        observer.next(rental);
        observer.complete();
      }, 200);
    });
  }

  createRental(request: RentalRequest): Observable<Rental> {
    return new Observable((observer) => {
      setTimeout(() => {
        const rentalDays = request.rentalDays || 7;
        const dueDate = new Date();
        dueDate.setDate(dueDate.getDate() + rentalDays);

        const newRental: Rental = {
          id: Math.max(...this.mockRentals.map((r) => r.id), 0) + 1,
          filmId: request.filmId,
          customerId: request.customerId,
          rentalDate: new Date(),
          dueDate,
          status: 'ACTIVE',
          rentalPrice: 4.99,
        };

        this.mockRentals.push(newRental);
        observer.next(newRental);
        observer.complete();
      }, 500);
    });
  }

  returnRental(id: number): Observable<Rental | undefined> {
    return new Observable((observer) => {
      setTimeout(() => {
        const rental = this.mockRentals.find((r) => r.id === id);
        if (rental) {
          rental.returnDate = new Date();
          rental.status = 'RETURNED';
        }
        observer.next(rental);
        observer.complete();
      }, 300);
    });
  }

  getRentalsByStatus(status: 'ACTIVE' | 'RETURNED' | 'OVERDUE'): Observable<Rental[]> {
    return new Observable((observer) => {
      setTimeout(() => {
        const rentals = this.mockRentals.filter((r) => r.status === status);
        observer.next(rentals);
        observer.complete();
      }, 300);
    });
  }
}
