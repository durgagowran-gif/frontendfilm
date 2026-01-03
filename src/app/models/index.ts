export enum Role {
  CUSTOMER = 'CUSTOMER',
  STAFF = 'STAFF',
}

export interface User {
  id: number;
  email: string;
  username: string;
  role: Role;
  firstName?: string;
  lastName?: string;
  createdAt?: Date;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface Actor {
  id: number;
  name: string;
  biography?: string;
  birthDate?: Date;
}

export interface Category {
  id: number;
  name: string;
  description?: string;
}

export interface Language {
  id: number;
  name: string;
  code?: string;
}

export interface Film {
  id: number;
  title: string;
  description?: string;
  releaseYear: number;
  rating: number; // 1-10
  price: number;
  posterUrl?: string;
  duration?: number; // in minutes
  directors?: string[];
  actors?: Actor[];
  categories?: Category[];
  languages?: Language[];
  createdAt?: Date;
  updatedAt?: Date;
}

export interface FilmFilter {
  title?: string;
  actorId?: number;
  categoryId?: number;
  languageId?: number;
  minRating?: number;
  maxRating?: number;
  minPrice?: number;
  maxPrice?: number;
  year?: number;
}

export interface Store {
  id: number;
  name: string;
  address: string;
  city: string;
  phone?: string;
}

export interface Inventory {
  id: number;
  filmId: number;
  storeId: number;
  quantity: number;
  reservedQuantity?: number;
  lastRestockDate?: Date;
  film?: Film;
  store?: Store;
}

export interface Rental {
  id: number;
  filmId: number;
  customerId: number;
  rentalDate: Date;
  dueDate: Date;
  returnDate?: Date;
  status: 'ACTIVE' | 'RETURNED' | 'OVERDUE';
  rentalPrice: number;
  film?: Film;
  customer?: User;
}

export interface Payment {
  id: number;
  rentalId: number;
  customerId: number;
  amount: number;
  paymentDate: Date;
  paymentMethod: 'CREDIT_CARD' | 'DEBIT_CARD' | 'CASH' | 'PAYPAL';
  status: 'COMPLETED' | 'PENDING' | 'FAILED';
  transactionId?: string;
  rental?: Rental;
  customer?: User;
}

export interface FilmCreateRequest {
  title: string;
  description?: string;
  releaseYear: number;
  rating: number;
  price: number;
  posterUrl?: string;
  duration?: number;
  directors?: string[];
  actorIds?: number[];
  categoryIds?: number[];
  languageIds?: number[];
}

export interface FilmUpdateRequest extends Partial<FilmCreateRequest> {
  id: number;
}

export interface RentalRequest {
  filmId: number;
  customerId: number;
  rentalDays?: number;
}

export interface PaymentRequest {
  rentalId: number;
  amount: number;
  paymentMethod: 'CREDIT_CARD' | 'DEBIT_CARD' | 'CASH' | 'PAYPAL';
}
