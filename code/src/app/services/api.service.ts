import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  Film, Actor, Category, Language, Customer, Store, Rental,
  Payment, Inventory, Staff, Address, City, Country,
  FilmDto, ActorDto, LanguageDto, CustomerDto, StoreDto,
  RentalDto, PaymentDTO, InventoryDTO, StaffDTO, AddressDto, CityDto, CountryDto
} from '../models';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = '/api';

  constructor(private http: HttpClient) {}

  // ===== FILMS =====
  getAllFilms(): Observable<Film[]> {
    return this.http.get<Film[]>(`${this.baseUrl}/films`);
  }

  getFilmById(id: number): Observable<Film> {
    return this.http.get<Film>(`${this.baseUrl}/films/${id}`);
  }

  createFilm(film: FilmDto): Observable<Film> {
    return this.http.post<Film>(`${this.baseUrl}/films/post`, film);
  }

  updateFilm(id: number, film: FilmDto): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/films/${id}`, film);
  }

  deleteFilm(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/films/${id}`);
  }

  // ===== ACTORS =====
  getActorsByLastName(lastName: string): Observable<Actor[]> {
    return this.http.get<Actor[]>(`${this.baseUrl}/actors/lastname/${lastName}`);
  }

  getActorsByFirstName(firstName: string): Observable<Actor[]> {
    return this.http.get<Actor[]>(`${this.baseUrl}/actors/firstname/${firstName}`);
  }

  getTopTenActors(): Observable<Actor[]> {
    return this.http.get<Actor[]>(`${this.baseUrl}/actors/toptenbyfilmcount`);
  }

  createActor(actor: ActorDto): Observable<string> {
    return this.http.post<string>(`${this.baseUrl}/actors/post`, actor);
  }

  assignFilmsToActor(actorId: number, filmIds: number[]): Observable<string> {
    return this.http.put<string>(`${this.baseUrl}/actors/${actorId}/film`, filmIds);
  }

  // ===== CATEGORIES =====
  getAllCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.baseUrl}/categories`);
  }

  getCategoryById(id: number): Observable<Category> {
    return this.http.get<Category>(`${this.baseUrl}/categories/${id}`);
  }

  // ===== LANGUAGES =====
  getAllLanguages(): Observable<Language[]> {
    return this.http.get<Language[]>(`${this.baseUrl}/languages`);
  }

  getLanguageById(id: number): Observable<Language> {
    return this.http.get<Language>(`${this.baseUrl}/languages/${id}`);
  }

  // ===== CUSTOMERS =====
  createCustomer(customer: CustomerDto): Observable<string> {
    return this.http.post<string>(`${this.baseUrl}/customers/post`, customer);
  }

  getCustomersByLastName(lastName: string): Observable<Customer[]> {
    return this.http.get<Customer[]>(`${this.baseUrl}/customers/lastname/${lastName}`);
  }

  getCustomersByFirstName(firstName: string): Observable<Customer[]> {
    return this.http.get<Customer[]>(`${this.baseUrl}/customers/firstname/${firstName}`);
  }

  getCustomersByEmail(email: string): Observable<Customer[]> {
    return this.http.get<Customer[]>(`${this.baseUrl}/customers/email/${email}`);
  }

  getActiveCustomers(): Observable<Customer[]> {
    return this.http.get<Customer[]>(`${this.baseUrl}/customers/active`);
  }

  getInactiveCustomers(): Observable<Customer[]> {
    return this.http.get<Customer[]>(`${this.baseUrl}/customers/inactive`);
  }

  getCustomersByPhone(phone: string): Observable<Customer[]> {
    return this.http.get<Customer[]>(`${this.baseUrl}/customers/phone/${phone}`);
  }

  getCustomersByCity(city: string): Observable<Customer[]> {
    return this.http.get<Customer[]>(`${this.baseUrl}/customers/city/${city}`);
  }

  getCustomersByCountry(country: string): Observable<Customer[]> {
    return this.http.get<Customer[]>(`${this.baseUrl}/customers/country/${country}`);
  }

  updateCustomerFirstName(id: number, firstName: string): Observable<Customer> {
    return this.http.put<Customer>(`${this.baseUrl}/customers/update/${id}/firstname`, firstName);
  }

  updateCustomerLastName(id: number, lastName: string): Observable<Customer> {
    return this.http.put<Customer>(`${this.baseUrl}/customers/update/${id}/lastname`, lastName);
  }

  updateCustomerEmail(id: number, email: string): Observable<Customer> {
    return this.http.put<Customer>(`${this.baseUrl}/customers/updateemail/${id}`, email);
  }

  updateCustomerPhone(id: number, phone: string): Observable<Customer> {
    return this.http.put<Customer>(`${this.baseUrl}/customers/updatephone/${id}`, phone);
  }

  updateCustomerAddress(customerId: number, addressId: number): Observable<Customer> {
    return this.http.put<Customer>(`${this.baseUrl}/customers/${customerId}/${addressId}`, {});
  }

  updateCustomerStore(customerId: number, store: Store): Observable<Customer> {
    return this.http.put<Customer>(`${this.baseUrl}/customers/update/${customerId}/store`, store);
  }

  // ===== RENTALS =====
  createRental(rental: RentalDto): Observable<string> {
    return this.http.post<string>(`${this.baseUrl}/rentals/add`, rental);
  }

  getRentalsByCustomerId(customerId: number): Observable<Rental[]> {
    return this.http.get<Rental[]>(`${this.baseUrl}/rentals/customer/${customerId}`);
  }

  getTopTenFilms(): Observable<Rental[]> {
    return this.http.get<Rental[]>(`${this.baseUrl}/rentals/toptenfilms`);
  }

  getTopTenFilmsByStore(storeId: number): Observable<Rental[]> {
    return this.http.get<Rental[]>(`${this.baseUrl}/rentals/toptenfilms/store/${storeId}`);
  }

  getPendingReturnsByStore(storeId: number): Observable<Map<number, string>> {
    return this.http.get<Map<number, string>>(`${this.baseUrl}/rentals/due/store/${storeId}`);
  }

  updateReturnDate(rentalId: number, returnDate: Date): Observable<Rental> {
    return this.http.post<Rental>(`${this.baseUrl}/rentals/update/returndate/${rentalId}`, returnDate);
  }

  // ===== PAYMENTS =====
  createPayment(payment: PaymentDTO): Observable<string> {
    return this.http.put<string>(`${this.baseUrl}/payment/add`, payment);
  }

  getRevenueByDate(): Observable<Map<Date, number>> {
    return this.http.get<Map<Date, number>>(`${this.baseUrl}/payment/revenue/datewise`);
  }

  getRevenueByStoreAndDate(storeId: number): Observable<Map<Date, number>> {
    return this.http.get<Map<Date, number>>(`${this.baseUrl}/payment/revenue/datewise/store/${storeId}`);
  }

  getRevenueByFilm(): Observable<Map<string, number>> {
    return this.http.get<Map<string, number>>(`${this.baseUrl}/payment/revenue/filmwise`);
  }

  getRevenueByFilmAndStore(filmId: number): Observable<Map<string, number>> {
    return this.http.get<Map<string, number>>(`${this.baseUrl}/payment/revenue/film/${filmId}`);
  }

  getRevenueFilmsByStore(storeId: number): Observable<Map<string, number>> {
    return this.http.get<Map<string, number>>(`${this.baseUrl}/payment/revenue/films/store/${storeId}`);
  }

  // ===== INVENTORY =====
  createInventory(inventory: InventoryDTO): Observable<Inventory> {
    return this.http.post<Inventory>(`${this.baseUrl}/inventory/add`, inventory);
  }

  getAllInventories(): Observable<InventoryDTO[]> {
    return this.http.get<InventoryDTO[]>(`${this.baseUrl}/inventory/films`);
  }

  getInventoriesByStore(storeId: number): Observable<InventoryDTO[]> {
    return this.http.get<InventoryDTO[]>(`${this.baseUrl}/inventory/store/${storeId}`);
  }

  getInventoriesByFilm(filmId: number): Observable<InventoryDTO[]> {
    return this.http.get<InventoryDTO[]>(`${this.baseUrl}/inventory/film/${filmId}`);
  }

  getInventoryByFilmAndStore(filmId: number, storeId: number): Observable<InventoryDTO> {
    return this.http.get<InventoryDTO>(`${this.baseUrl}/inventory/film/${filmId}/store/${storeId}`);
  }

  // ===== STORES =====
  getAllStores(): Observable<Store[]> {
    return this.http.get<Store[]>(`${this.baseUrl}/stores`);
  }

  getStoreById(id: number): Observable<Store> {
    return this.http.get<Store>(`${this.baseUrl}/stores/${id}`);
  }

  createStore(store: StoreDto): Observable<Store> {
    return this.http.post<Store>(`${this.baseUrl}/stores/post`, store);
  }

  updateStore(id: number, store: StoreDto): Observable<Store> {
    return this.http.put<Store>(`${this.baseUrl}/stores/${id}`, store);
  }

  // ===== STAFF =====
  getAllStaff(): Observable<Staff[]> {
    return this.http.get<Staff[]>(`${this.baseUrl}/staff`);
  }

  getStaffById(id: number): Observable<Staff> {
    return this.http.get<Staff>(`${this.baseUrl}/staff/${id}`);
  }

  getStaffByStore(storeId: number): Observable<Staff[]> {
    return this.http.get<Staff[]>(`${this.baseUrl}/staff/store/${storeId}`);
  }

  createStaff(staff: StaffDTO): Observable<Staff> {
    return this.http.post<Staff>(`${this.baseUrl}/staff/post`, staff);
  }

  updateStaff(id: number, staff: StaffDTO): Observable<Staff> {
    return this.http.put<Staff>(`${this.baseUrl}/staff/${id}`, staff);
  }

  updateStaffFirstName(id: number, firstName: string): Observable<Staff> {
    return this.http.put<Staff>(`${this.baseUrl}/staff/update/${id}/firstname`, firstName);
  }

  updateStaffLastName(id: number, lastName: string): Observable<Staff> {
    return this.http.put<Staff>(`${this.baseUrl}/staff/update/${id}/lastname`, lastName);
  }

  updateStaffEmail(id: number, email: string): Observable<Staff> {
    return this.http.put<Staff>(`${this.baseUrl}/staff/update/${id}/email`, email);
  }

  updateStaffPhone(id: number, phone: string): Observable<Staff> {
    return this.http.put<Staff>(`${this.baseUrl}/staff/update/${id}/phone`, phone);
  }

  // ===== ADDRESSES =====
  createAddress(address: AddressDto): Observable<Address> {
    return this.http.post<Address>(`${this.baseUrl}/addresses/post`, address);
  }

  getAddressById(id: number): Observable<Address> {
    return this.http.get<Address>(`${this.baseUrl}/addresses/${id}`);
  }

  getAddressesByCity(city: string): Observable<Address[]> {
    return this.http.get<Address[]>(`${this.baseUrl}/addresses/city/${city}`);
  }

  // ===== CITIES =====
  getAllCities(): Observable<City[]> {
    return this.http.get<City[]>(`${this.baseUrl}/cities`);
  }

  getCityById(id: number): Observable<City> {
    return this.http.get<City>(`${this.baseUrl}/cities/${id}`);
  }

  getCitiesByCountry(countryId: number): Observable<City[]> {
    return this.http.get<City[]>(`${this.baseUrl}/cities/country/${countryId}`);
  }

  // ===== COUNTRIES =====
  getAllCountries(): Observable<Country[]> {
    return this.http.get<Country[]>(`${this.baseUrl}/countries`);
  }

  getCountryById(id: number): Observable<Country> {
    return this.http.get<Country>(`${this.baseUrl}/countries/${id}`);
  }
}
