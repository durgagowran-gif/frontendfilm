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
  language: Language;
  actors: Actor[];
  categories: Category[];
}

export interface FilmDto {
  title: string;
  description: string;
  releaseYear: number;
  rentalDuration: number;
  rentalRate: number;
  length: number;
  replacementCost: number;
  rating: string;
  languageId: number;
}

export interface Actor {
  actorId: number;
  firstName: string;
  lastName: string;
}

export interface ActorDto {
  firstName: string;
  lastName: string;
}

export interface Category {
  categoryId: number;
  name: string;
}

export interface Language {
  languageId: number;
  name: string;
}

export interface LanguageDto {
  name: string;
}

export interface Customer {
  customerId: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: Address;
  store: Store;
  active: boolean;
}

export interface CustomerDto {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  addressId: number;
  storeId: number;
}

export interface Address {
  addressId: number;
  address: string;
  district: string;
  city: City;
  postalCode: string;
  phone: string;
}

export interface AddressDto {
  address: string;
  district: string;
  cityId: number;
  postalCode: string;
  phone: string;
}

export interface City {
  cityId: number;
  city: string;
  country: Country;
}

export interface CityDto {
  city: string;
  countryId: number;
}

export interface Country {
  countryId: number;
  country: string;
}

export interface CountryDto {
  country: string;
}

export interface Store {
  storeId: number;
  manager: Staff;
  address: Address;
}

export interface StoreDto {
  managerId: number;
  addressId: number;
}

export interface Staff {
  staffId: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  active: boolean;
  store: Store;
  address: Address;
}

export interface StaffDTO {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  active: boolean;
  storeId: number;
  addressId: number;
  password: string;
}

export interface Rental {
  rentalId: number;
  rentalDate: Date;
  inventoryId: number;
  customerId: number;
  returnDate: Date;
  staff: Staff;
  film: Film;
  customer: Customer;
}

export interface RentalDto {
  inventoryId: number;
  customerId: number;
  rentalDate: string;
  returnDate: string;
}

export interface Payment {
  paymentId: number;
  customerId: number;
  staff: Staff;
  rentalId: number;
  amount: number;
  paymentDate: Date;
}

export interface PaymentDTO {
  customerId: number;
  staffId: number;
  rentalId: number;
  amount: number;
}

export interface Inventory {
  inventoryId: number;
  film: Film;
  store: Store;
  lastUpdate: Date;
  quantity: number;
}

export interface InventoryDTO {
  filmId: number;
  storeId: number;
  quantity: number;
}

export interface CartItem {
  film: Film;
  quantity: number;
  rentalDate: Date;
  returnDate: Date;
}

export type UserRole = 'CUSTOMER' | 'STAFF';

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
}
