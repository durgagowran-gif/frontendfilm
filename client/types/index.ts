// User and Auth Types
export type UserRole = 'CUSTOMER' | 'STAFF';

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
}

// Film Types
export interface Film {
  filmId: number;
  title: string;
  description: string;
  releaseYear: number;
  rentalDuration: number;
  rentalRate: number;
  length: number;
  replacementCost: number;
  rating: string;
  language?: Language;
  actors?: Actor[];
  categories?: Category[];
}

// Actor Types
export interface Actor {
  actorId: number;
  firstName: string;
  lastName: string;
}

// Category Types
export interface Category {
  categoryId: number;
  name: string;
}

// Language Types
export interface Language {
  languageId: number;
  name: string;
}

// Customer Types
export interface Customer {
  customerId: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  active: boolean;
}

// Rental Types
export interface Rental {
  rentalId: number;
  rentalDate: string;
  returnDate: string;
  filmId: number;
  customerId: number;
  film?: Film;
}

// Cart Types
export interface CartItem {
  film: Film;
  quantity: number;
  rentalDate: Date;
  returnDate: Date;
}

// Payment Types
export interface Payment {
  paymentId: number;
  customerId: number;
  rentalId: number;
  amount: number;
  paymentDate: string;
}

// Store Types
export interface Store {
  storeId: number;
  address?: string;
}

// Inventory Types
export interface Inventory {
  inventoryId: number;
  filmId: number;
  storeId: number;
  quantity: number;
}
