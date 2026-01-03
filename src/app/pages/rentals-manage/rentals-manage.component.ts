import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RentalService } from '../../services/rental.service';
import { Rental } from '../../models';

@Component({
  selector: 'app-rentals-manage',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './rentals-manage.component.html',
})
export class RentalsManageComponent implements OnInit {
  rentals: Rental[] = [];
  isLoading = false;

  constructor(private rentalService: RentalService) {}

  ngOnInit(): void {
    this.loadRentals();
  }

  private loadRentals(): void {
    this.isLoading = true;
    this.rentalService.getAllRentals().subscribe({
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
