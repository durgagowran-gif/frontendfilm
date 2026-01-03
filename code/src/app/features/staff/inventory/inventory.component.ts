import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../../services/api.service';
import { InventoryDTO } from '../../../models';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-inventory',
  templateUrl: './inventory.component.html',
  styleUrls: ['./inventory.component.scss']
})
export class InventoryComponent implements OnInit {
  inventories: InventoryDTO[] = [];
  isLoading = true;
  inventoryForm!: FormGroup;
  displayedColumns: string[] = ['filmId', 'storeId', 'quantity', 'actions'];

  constructor(
    private apiService: ApiService,
    private fb: FormBuilder,
    private snackBar: MatSnackBar
  ) {
    this.inventoryForm = this.fb.group({
      filmId: ['', [Validators.required]],
      storeId: ['', [Validators.required]],
      quantity: ['', [Validators.required, Validators.min(1)]]
    });
  }

  ngOnInit(): void {
    this.loadInventories();
  }

  loadInventories(): void {
    this.apiService.getAllInventories().subscribe({
      next: (data) => {
        this.inventories = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.snackBar.open('Failed to load inventories', 'Close', { duration: 3000 });
        this.isLoading = false;
      }
    });
  }

  addInventory(): void {
    if (!this.inventoryForm.valid) {
      this.snackBar.open('Please fill in all required fields', 'Close', { duration: 3000 });
      return;
    }

    const inventory: InventoryDTO = this.inventoryForm.value;
    this.apiService.createInventory(inventory).subscribe({
      next: () => {
        this.loadInventories();
        this.inventoryForm.reset();
        this.snackBar.open('Inventory added successfully!', 'Close', { duration: 3000 });
      },
      error: (err) => {
        this.snackBar.open('Failed to add inventory', 'Close', { duration: 3000 });
      }
    });
  }
}
