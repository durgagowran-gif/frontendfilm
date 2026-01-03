import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InventoryService } from '../../services/inventory.service';
import { Inventory, Store } from '../../models';

@Component({
  selector: 'app-inventory',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './inventory.component.html',
})
export class InventoryComponent implements OnInit {
  inventories: Inventory[] = [];
  stores: Store[] = [];
  isLoading = false;
  showForm = false;

  formData = {
    filmId: 0,
    storeId: 0,
    quantity: 0,
  };

  constructor(private inventoryService: InventoryService) {}

  ngOnInit(): void {
    this.loadInventories();
    this.loadStores();
  }

  private loadInventories(): void {
    this.isLoading = true;
    this.inventoryService.getAllInventories().subscribe({
      next: (inventories) => {
        this.inventories = inventories;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      },
    });
  }

  private loadStores(): void {
    this.inventoryService.getStores().subscribe((stores) => {
      this.stores = stores;
    });
  }

  openForm(): void {
    this.showForm = true;
  }

  closeForm(): void {
    this.showForm = false;
    this.formData = { filmId: 0, storeId: 0, quantity: 0 };
  }

  saveInventory(): void {
    if (this.formData.filmId && this.formData.storeId && this.formData.quantity) {
      this.inventoryService
        .addInventory(this.formData.filmId, this.formData.storeId, this.formData.quantity)
        .subscribe({
          next: () => {
            this.loadInventories();
            this.closeForm();
            alert('Inventory added successfully!');
          },
          error: () => {
            alert('Failed to add inventory');
          },
        });
    }
  }

  deleteInventory(id: number): void {
    if (confirm('Are you sure?')) {
      this.inventoryService.deleteInventory(id).subscribe({
        next: () => {
          this.loadInventories();
          alert('Inventory deleted!');
        },
      });
    }
  }
}
