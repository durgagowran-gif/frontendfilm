import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-rentals-manage',
  templateUrl: './rentals-manage.component.html'
})
export class RentalsManageComponent implements OnInit {
  displayedColumns = ['rentalId', 'customer', 'film', 'rentalDate', 'returnDate'];
  rentals: any[] = [];

  constructor(private snackBar: MatSnackBar) {}

  ngOnInit(): void {
    // Load rentals from API
  }
}
