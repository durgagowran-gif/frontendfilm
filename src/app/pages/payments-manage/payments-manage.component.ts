import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaymentService } from '../../services/payment.service';
import { Payment } from '../../models';

@Component({
  selector: 'app-payments-manage',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './payments-manage.component.html',
})
export class PaymentsManageComponent implements OnInit {
  payments: Payment[] = [];
  isLoading = false;

  get totalRevenue() {
    return this.payments.reduce((sum, p) => sum + (p.status === 'COMPLETED' ? p.amount : 0), 0).toFixed(2);
  }

  constructor(private paymentService: PaymentService) {}

  ngOnInit(): void {
    this.loadPayments();
  }

  private loadPayments(): void {
    this.isLoading = true;
    this.paymentService.getAllPayments().subscribe({
      next: (payments) => {
        this.payments = payments;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      },
    });
  }
}
