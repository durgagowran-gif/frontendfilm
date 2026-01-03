import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../../services/api.service';
import { CustomerDto } from '../../../models';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-customers-manage',
  templateUrl: './customers-manage.component.html'
})
export class CustomersManageComponent implements OnInit {
  customerForm!: FormGroup;
  displayedColumns = ['firstName', 'lastName', 'email', 'phone'];
  customers: any[] = [];

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    private snackBar: MatSnackBar
  ) {
    this.customerForm = this.fb.group({
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required]],
      addressId: ['', [Validators.required]],
      storeId: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
  }

  createCustomer(): void {
    if (!this.customerForm.valid) {
      this.snackBar.open('Please fill in all fields', 'Close', { duration: 3000 });
      return;
    }

    const customer: CustomerDto = this.customerForm.value;
    this.apiService.createCustomer(customer).subscribe({
      next: () => {
        this.snackBar.open('Customer created!', 'Close', { duration: 3000 });
        this.customerForm.reset();
      },
      error: (err) => {
        this.snackBar.open('Failed to create customer', 'Close', { duration: 3000 });
      }
    });
  }
}
