// Actor Model
export interface Actor {
  actorId: number;
  firstName: string;
  lastName: string;
  dateOfBirth?: Date;
  nationality?: string;
  biography?: string;
  filmCount?: number;
}

// Address Model
export interface Address {
  addressId: number;
  street: string;
  city: City;
  postalCode: string;
  phone?: string;
}

// City Model
export interface City {
  cityId: number;
  cityName: string;
  country: Country;
}

// Country Model
export interface Country {
  countryId: number;
  countryName: string;
  continentName: string;
}

// Category Model
export interface Category {
  categoryId: number;
  name: string;
  description?: string;
}

// Language Model
export interface Language {
  languageId: number;
  languageName: string;
}

// Film Model
export interface Film {
  filmId: number;
  title: string;
  description?: string;
  releaseYear: number;
  duration?: number;
  rentalPrice: number;
  rentalDuration: number;
  replacementCost?: number;
  ratingValue?: string;
  specialFeatures?: string;
  actors?: Actor[];
  categories?: Category[];
  languages?: Language[];
}

// Store Model
export interface Store {
  storeId: number;
  managerStaffId?: number;
  address: Address;
}

// Inventory Model
export interface Inventory {
  inventoryId: number;
  film: Film;
  store: Store;
  lastUpdate: Date;
  quantityAvailable: number;
}

// Customer Model
export interface Customer {
  customerId: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: Address;
  active: boolean;
  createDate: Date;
}

// Staff Model
export interface Staff {
  staffId: number;
  firstName: string;
  lastName: string;
  address: Address;
  email: string;
  store: Store;
  active: boolean;
  username: string;
  password?: string;
  lastUpdate: Date;
  picture?: string;
}

// Rental Model
export interface Rental {
  rentalId: number;
  rentalDate: Date;
  inventory: Inventory;
  customer: Customer;
  returnDate?: Date;
  staff: Staff;
  lastUpdate: Date;
}

// Payment Model
export interface Payment {
  paymentId: number;
  customer: Customer;
  staff: Staff;
  rental: Rental;
  amount: number;
  paymentDate: Date;
  lastUpdate: Date;
}

// Authentication Models
export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  staffId: number;
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  store: Store;
  active: boolean;
  token?: string;
}

// Request/Response DTOs
export interface FilmCategoryDto {
  filmId: number;
  categoryId: number;
}

export interface FilmDto {
  filmId: number;
  title: string;
  description?: string;
  releaseYear: number;
  duration?: number;
  rentalPrice: number;
  rentalDuration: number;
  replacementCost?: number;
  ratingValue?: string;
  specialFeatures?: string;
  categories?: Category[];
}

export interface RentalDto {
  rentalId: number;
  rentalDate: Date;
  inventory: Inventory;
  customer: Customer;
  returnDate?: Date;
  staff: Staff;
}

export interface PaymentDTO {
  paymentId: number;
  customer: Customer;
  staff: Staff;
  rental: Rental;
  amount: number;
  paymentDate: Date;
}

export interface InventoryDTO {
  inventoryId: number;
  film: Film;
  store: Store;
  quantityAvailable: number;
  lastUpdate: Date;
}

export interface CustomerDto {
  customerId: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: Address;
  active: boolean;
  createDate: Date;
}

export interface StaffDTO {
  staffId: number;
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  store: Store;
  active: boolean;
  lastUpdate: Date;
}
