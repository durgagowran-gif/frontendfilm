import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Inventory, Store } from '../models';

@Injectable({
  providedIn: 'root',
})
export class InventoryService {
  private mockInventories: Inventory[] = [
    {
      id: 1,
      filmId: 1,
      storeId: 1,
      quantity: 10,
      reservedQuantity: 2,
      lastRestockDate: new Date(new Date().setDate(new Date().getDate() - 7)),
    },
    {
      id: 2,
      filmId: 2,
      storeId: 1,
      quantity: 8,
      reservedQuantity: 1,
      lastRestockDate: new Date(new Date().setDate(new Date().getDate() - 14)),
    },
    {
      id: 3,
      filmId: 3,
      storeId: 1,
      quantity: 15,
      reservedQuantity: 0,
      lastRestockDate: new Date(new Date().setDate(new Date().getDate() - 3)),
    },
    {
      id: 4,
      filmId: 1,
      storeId: 2,
      quantity: 5,
      reservedQuantity: 1,
      lastRestockDate: new Date(new Date().setDate(new Date().getDate() - 21)),
    },
  ];

  private mockStores: Store[] = [
    { id: 1, name: 'Downtown Store', address: '123 Main St', city: 'New York' },
    { id: 2, name: 'Mall Store', address: '456 Shopping Center', city: 'Los Angeles' },
    { id: 3, name: 'Airport Store', address: '789 Terminal Road', city: 'Chicago' },
  ];

  constructor() {}

  getInventoriesByFilm(filmId: number): Observable<Inventory[]> {
    return new Observable((observer) => {
      setTimeout(() => {
        const inventories = this.mockInventories.filter((i) => i.filmId === filmId);
        observer.next(inventories);
        observer.complete();
      }, 300);
    });
  }

  getInventoriesByStore(storeId: number): Observable<Inventory[]> {
    return new Observable((observer) => {
      setTimeout(() => {
        const inventories = this.mockInventories.filter((i) => i.storeId === storeId);
        observer.next(inventories);
        observer.complete();
      }, 300);
    });
  }

  getAllInventories(): Observable<Inventory[]> {
    return new Observable((observer) => {
      setTimeout(() => {
        observer.next([...this.mockInventories]);
        observer.complete();
      }, 300);
    });
  }

  getInventoryById(id: number): Observable<Inventory | undefined> {
    return new Observable((observer) => {
      setTimeout(() => {
        const inventory = this.mockInventories.find((i) => i.id === id);
        observer.next(inventory);
        observer.complete();
      }, 200);
    });
  }

  updateInventory(id: number, quantity: number): Observable<Inventory | undefined> {
    return new Observable((observer) => {
      setTimeout(() => {
        const inventory = this.mockInventories.find((i) => i.id === id);
        if (inventory) {
          inventory.quantity = quantity;
          inventory.lastRestockDate = new Date();
        }
        observer.next(inventory);
        observer.complete();
      }, 300);
    });
  }

  addInventory(filmId: number, storeId: number, quantity: number): Observable<Inventory> {
    return new Observable((observer) => {
      setTimeout(() => {
        const newInventory: Inventory = {
          id: Math.max(...this.mockInventories.map((i) => i.id), 0) + 1,
          filmId,
          storeId,
          quantity,
          reservedQuantity: 0,
          lastRestockDate: new Date(),
        };

        this.mockInventories.push(newInventory);
        observer.next(newInventory);
        observer.complete();
      }, 300);
    });
  }

  deleteInventory(id: number): Observable<void> {
    return new Observable((observer) => {
      setTimeout(() => {
        const index = this.mockInventories.findIndex((i) => i.id === id);
        if (index !== -1) {
          this.mockInventories.splice(index, 1);
        }
        observer.complete();
      }, 300);
    });
  }

  getStores(): Observable<Store[]> {
    return new Observable((observer) => {
      observer.next([...this.mockStores]);
      observer.complete();
    });
  }

  getStoreById(id: number): Observable<Store | undefined> {
    return new Observable((observer) => {
      const store = this.mockStores.find((s) => s.id === id);
      observer.next(store);
      observer.complete();
    });
  }
}
