import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-payment-manage',
  templateUrl: './payment-manage.component.html'
})
export class PaymentManageComponent implements OnInit {
  displayedColumns = ['paymentId', 'customer', 'amount', 'paymentDate'];
  payments: any[] = [];

  constructor(private snackBar: MatSnackBar) {}

  ngOnInit(): void {
    // Load payments from API
  }
}
