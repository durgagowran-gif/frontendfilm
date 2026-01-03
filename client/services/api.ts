import type { Film, Actor, Category, Language, Customer, Rental, Payment, Inventory } from '../types/index';

const API_BASE = '/api';

class ApiService {
  // Films
  async getAllFilms(): Promise<Film[]> {
    const res = await fetch(`${API_BASE}/films`);
    if (!res.ok) throw new Error('Failed to fetch films');
    return res.json();
  }

  async getFilmById(id: number): Promise<Film> {
    const res = await fetch(`${API_BASE}/films/${id}`);
    if (!res.ok) throw new Error('Failed to fetch film');
    return res.json();
  }

  async createFilm(film: any): Promise<Film> {
    const res = await fetch(`${API_BASE}/films/post`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(film),
    });
    if (!res.ok) throw new Error('Failed to create film');
    return res.json();
  }

  async deleteFilm(id: number): Promise<void> {
    const res = await fetch(`${API_BASE}/films/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete film');
  }

  // Actors
  async getTopActors(): Promise<Actor[]> {
    const res = await fetch(`${API_BASE}/actors/toptenbyfilmcount`);
    if (!res.ok) throw new Error('Failed to fetch actors');
    return res.json();
  }

  // Categories
  async getAllCategories(): Promise<Category[]> {
    const res = await fetch(`${API_BASE}/categories`);
    if (!res.ok) throw new Error('Failed to fetch categories');
    return res.json();
  }

  // Languages
  async getAllLanguages(): Promise<Language[]> {
    const res = await fetch(`${API_BASE}/languages`);
    if (!res.ok) throw new Error('Failed to fetch languages');
    return res.json();
  }

  // Customers
  async createCustomer(data: any): Promise<string> {
    const res = await fetch(`${API_BASE}/customers/post`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create customer');
    return res.json();
  }

  async getActiveCustomers(): Promise<Customer[]> {
    const res = await fetch(`${API_BASE}/customers/active`);
    if (!res.ok) throw new Error('Failed to fetch customers');
    return res.json();
  }

  // Rentals
  async createRental(data: any): Promise<Rental> {
    const res = await fetch(`${API_BASE}/rentals/add`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create rental');
    return res.json();
  }

  async getRentalsByCustomer(customerId: number): Promise<Rental[]> {
    const res = await fetch(`${API_BASE}/rentals/customer/${customerId}`);
    if (!res.ok) throw new Error('Failed to fetch rentals');
    return res.json();
  }

  // Payments
  async createPayment(data: any): Promise<string> {
    const res = await fetch(`${API_BASE}/payment/add`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create payment');
    return res.json();
  }

  // Inventory
  async getInventoryByStore(storeId: number): Promise<Inventory[]> {
    const res = await fetch(`${API_BASE}/inventory/store/${storeId}`);
    if (!res.ok) throw new Error('Failed to fetch inventory');
    return res.json();
  }

  async createInventory(data: any): Promise<Inventory> {
    const res = await fetch(`${API_BASE}/inventory/add`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create inventory');
    return res.json();
  }
}

export const apiService = new ApiService();
