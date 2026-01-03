import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RentalService } from '../../services/rental.service';
import { PaymentService } from '../../services/payment.service';
import { AuthService } from '../../services/auth.service';
import { Rental, Payment } from '../../models';
import { PaymentModalComponent } from '../../components/payment-modal/payment-modal.component';

@Component({
  selector: 'app-rentals',
  standalone: true,
  imports: [CommonModule, PaymentModalComponent],
  templateUrl: './rentals.component.html',
})
export class RentalsComponent implements OnInit {
  rentals: Rental[] = [];
  payments: Payment[] = [];
  isLoading = false;
  isPaymentModalOpen = false;
  selectedRental: Rental | null = null;
  paymentSuccess = false;
  paymentError = '';

  get activeCount() {
    return this.rentals.filter((r) => r.status === 'ACTIVE').length;
  }

  get completedCount() {
    return this.rentals.filter((r) => r.status === 'RETURNED').length;
  }

  get overdueCount() {
    return this.rentals.filter((r) => r.status === 'OVERDUE').length;
  }

  constructor(
    private rentalService: RentalService,
    private paymentService: PaymentService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadRentals();
    this.loadPayments();
  }

  loadRentals(): void {
    const currentUser = this.authService.getCurrentUser();
    if (currentUser) {
      this.isLoading = true;
      this.rentalService.getRentalsByCustomer(currentUser.id).subscribe({
        next: (rentals) => {
          this.rentals = rentals;
          this.isLoading = false;
        },
        error: () => {
          this.isLoading = false;
        },
      });
    }
  }

  loadPayments(): void {
    const currentUser = this.authService.getCurrentUser();
    if (currentUser) {
      this.paymentService.getPaymentsByCustomer(currentUser.id).subscribe({
        next: (payments) => {
          this.payments = payments;
        },
      });
    }
  }

  isRentalPaid(rentalId: number): boolean {
    return this.payments.some((p) => p.rentalId === rentalId && p.status === 'COMPLETED');
  }

  openPaymentModal(rental: Rental): void {
    this.selectedRental = rental;
    this.isPaymentModalOpen = true;
    this.paymentError = '';
    this.paymentSuccess = false;
  }

  closePaymentModal(): void {
    this.isPaymentModalOpen = false;
    this.selectedRental = null;
    this.paymentSuccess = false;
  }

  processPayment(event: { method: string; rental: Rental }): void {
    const { method, rental } = event;
    const currentUser = this.authService.getCurrentUser();

    if (!currentUser) {
      this.paymentError = 'User not authenticated';
      return;
    }

    this.paymentService
      .processPayment(
        {
          rentalId: rental.id,
          amount: rental.rentalPrice,
          paymentMethod: method as 'CREDIT_CARD' | 'DEBIT_CARD' | 'CASH' | 'PAYPAL',
        },
        currentUser.id
      )
      .subscribe({
        next: () => {
          this.paymentSuccess = true;
          setTimeout(() => {
            this.closePaymentModal();
            this.loadPayments();
          }, 1500);
        },
        error: () => {
          this.paymentError = 'Payment failed. Please try again.';
        },
      });
  }
}
