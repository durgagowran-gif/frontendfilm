import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Rental } from '../../models';

@Component({
  selector: 'app-payment-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payment-modal.component.html',
  styleUrls: ['./payment-modal.component.css'],
})
export class PaymentModalComponent {
  @Input() isOpen = false;
  @Input() rental: Rental | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() confirm = new EventEmitter<{ method: string; rental: Rental }>();

  paymentMethod = 'CREDIT_CARD';
  isProcessing = false;

  paymentMethods = [
    { value: 'CREDIT_CARD', label: 'Credit Card' },
    { value: 'DEBIT_CARD', label: 'Debit Card' },
    { value: 'PAYPAL', label: 'PayPal' },
    { value: 'CASH', label: 'Cash' },
  ];

  onClose(): void {
    this.close.emit();
  }

  onConfirm(): void {
    if (this.rental) {
      this.isProcessing = true;
      this.confirm.emit({
        method: this.paymentMethod,
        rental: this.rental,
      });
    }
  }
}
