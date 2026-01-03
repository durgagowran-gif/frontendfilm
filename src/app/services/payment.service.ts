import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Payment, PaymentRequest } from '../models';

@Injectable({
  providedIn: 'root',
})
export class PaymentService {
  private mockPayments: Payment[] = [
    {
      id: 1,
      rentalId: 2,
      customerId: 1,
      amount: 3.99,
      paymentDate: new Date(new Date().setDate(new Date().getDate() - 6)),
      paymentMethod: 'CREDIT_CARD',
      status: 'COMPLETED',
      transactionId: 'TXN-001-ABC',
    },
  ];

  constructor() {}

  getPaymentsByCustomer(customerId: number): Observable<Payment[]> {
    return new Observable((observer) => {
      setTimeout(() => {
        const payments = this.mockPayments.filter((p) => p.customerId === customerId);
        observer.next(payments);
        observer.complete();
      }, 300);
    });
  }

  getAllPayments(): Observable<Payment[]> {
    return new Observable((observer) => {
      setTimeout(() => {
        observer.next([...this.mockPayments]);
        observer.complete();
      }, 300);
    });
  }

  getPaymentById(id: number): Observable<Payment | undefined> {
    return new Observable((observer) => {
      setTimeout(() => {
        const payment = this.mockPayments.find((p) => p.id === id);
        observer.next(payment);
        observer.complete();
      }, 200);
    });
  }

  processPayment(request: PaymentRequest, customerId?: number): Observable<Payment> {
    return new Observable((observer) => {
      setTimeout(() => {
        const newPayment: Payment = {
          id: Math.max(...this.mockPayments.map((p) => p.id), 0) + 1,
          rentalId: request.rentalId,
          customerId: customerId || 1,
          amount: request.amount,
          paymentDate: new Date(),
          paymentMethod: request.paymentMethod,
          status: 'COMPLETED',
          transactionId: 'TXN-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
        };

        this.mockPayments.push(newPayment);
        observer.next(newPayment);
        observer.complete();
      }, 800);
    });
  }

  getPaymentsByStatus(status: 'COMPLETED' | 'PENDING' | 'FAILED'): Observable<Payment[]> {
    return new Observable((observer) => {
      setTimeout(() => {
        const payments = this.mockPayments.filter((p) => p.status === status);
        observer.next(payments);
        observer.complete();
      }, 300);
    });
  }
}
