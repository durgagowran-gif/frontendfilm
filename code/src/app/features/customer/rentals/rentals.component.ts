import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../services/api.service';
import { RoleService } from '../../../services/role.service';
import { Rental } from '../../../models';

@Component({
  selector: 'app-rentals',
  templateUrl: './rentals.component.html',
  styleUrls: ['./rentals.component.scss']
})
export class RentalsComponent implements OnInit {
  rentals: Rental[] = [];
  isLoading = true;
  errorMessage = '';
  displayedColumns: string[] = ['film', 'rentalDate', 'returnDate', 'customer'];

  constructor(
    private apiService: ApiService,
    private roleService: RoleService
  ) {}

  ngOnInit(): void {
    const user = this.roleService.getUser();
    if (user) {
      this.loadRentals(user.id);
    }
  }

  loadRentals(customerId: number): void {
    this.apiService.getRentalsByCustomerId(customerId).subscribe({
      next: (data) => {
        this.rentals = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = 'Failed to load rental history';
        this.isLoading = false;
      }
    });
  }
}
