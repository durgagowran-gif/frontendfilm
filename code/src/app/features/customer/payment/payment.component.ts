import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../../services/api.service';
import { RoleService } from '../../../services/role.service';
import { PaymentDTO } from '../../../models';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.scss']
})
export class PaymentComponent implements OnInit {
  paymentForm!: FormGroup;
  isProcessing = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    private roleService: RoleService,
    private snackBar: MatSnackBar
  ) {
    this.paymentForm = this.fb.group({
      rentalId: ['', [Validators.required]],
      amount: ['', [Validators.required, Validators.min(0.01)]]
    });
  }

  ngOnInit(): void {
  }

  makePayment(): void {
    if (!this.paymentForm.valid) {
      this.errorMessage = 'Please fill in all required fields';
      return;
    }

    const user = this.roleService.getUser();
    if (!user) {
      this.errorMessage = 'User not logged in';
      return;
    }

    this.isProcessing = true;
    const payment: PaymentDTO = {
      customerId: user.id,
      staffId: 1, // In a real scenario, get from logged-in staff
      rentalId: this.paymentForm.get('rentalId')?.value,
      amount: this.paymentForm.get('amount')?.value
    };

    this.apiService.createPayment(payment).subscribe({
      next: (response) => {
        this.successMessage = 'Payment processed successfully!';
        this.snackBar.open('Payment successful!', 'Close', { duration: 3000 });
        this.paymentForm.reset();
        this.errorMessage = '';
        this.isProcessing = false;
      },
      error: (err) => {
        this.errorMessage = 'Failed to process payment. Please try again.';
        this.isProcessing = false;
      }
    });
  }
}
