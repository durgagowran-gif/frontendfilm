import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import {
  LoginRequest,
  LoginResponse,
  Film,
  Category,
  Actor,
  Language,
  Rental,
  Payment,
  Customer,
  Staff,
  Store,
  Inventory,
  Country,
  City,
  Address,
} from '../models/backend.models';
import { API_ENDPOINTS } from './api.config';

@Injectable({
  providedIn: 'root',
})
export class BackendApiService {
  private authToken: string | null = null;
  private currentUser$ = new BehaviorSubject<LoginResponse | null>(null);
  private httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
    }),
  };

  constructor(private http: HttpClient) {
    this.loadAuthToken();
  }

  // ==================== Authentication ====================
  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(API_ENDPOINTS.AUTH.LOGIN, credentials, this.httpOptions)
      .pipe(
        tap((response) => {
          this.authToken = response.token || 'token-' + response.staffId;
          localStorage.setItem('authToken', this.authToken);
          this.currentUser$.next(response);
          localStorage.setItem('currentUser', JSON.stringify(response));
        }),
        catchError((error) => {
          console.error('Login failed:', error);
          throw error;
        })
      );
  }

  logout(): void {
    this.authToken = null;
    localStorage.removeItem('authToken');
    localStorage.removeItem('currentUser');
    this.currentUser$.next(null);
  }

  getCurrentUser(): LoginResponse | null {
    return this.currentUser$.value;
  }

  getCurrentUser$(): Observable<LoginResponse | null> {
    return this.currentUser$.asObservable();
  }

  private loadAuthToken(): void {
    const token = localStorage.getItem('authToken');
    const user = localStorage.getItem('currentUser');
    if (token) {
      this.authToken = token;
    }
    if (user) {
      this.currentUser$.next(JSON.parse(user));
    }
  }

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json',
      Authorization: this.authToken ? `Bearer ${this.authToken}` : '',
    });
  }

  // ==================== Films ====================
  getFilms(): Observable<Film[]> {
    return this.http.get<Film[]>(API_ENDPOINTS.FILMS.GET_ALL, {
      headers: this.getHeaders(),
    });
  }

  getFilmById(id: number): Observable<Film> {
    return this.http.get<Film>(API_ENDPOINTS.FILMS.GET_BY_ID(id), {
      headers: this.getHeaders(),
    });
  }

  createFilm(film: Film): Observable<Film> {
    return this.http.post<Film>(API_ENDPOINTS.FILMS.CREATE, film, {
      headers: this.getHeaders(),
    });
  }

  updateFilm(id: number, film: Film): Observable<Film> {
    return this.http.put<Film>(API_ENDPOINTS.FILMS.UPDATE(id), film, {
      headers: this.getHeaders(),
    });
  }

  deleteFilm(id: number): Observable<void> {
    return this.http.delete<void>(API_ENDPOINTS.FILMS.DELETE(id), {
      headers: this.getHeaders(),
    });
  }

  // ==================== Categories ====================
  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(API_ENDPOINTS.CATEGORIES.GET_ALL, {
      headers: this.getHeaders(),
    });
  }

  getCategoryById(id: number): Observable<Category> {
    return this.http.get<Category>(API_ENDPOINTS.CATEGORIES.GET_BY_ID(id), {
      headers: this.getHeaders(),
    });
  }

  createCategory(category: Category): Observable<Category> {
    return this.http.post<Category>(API_ENDPOINTS.CATEGORIES.CREATE, category, {
      headers: this.getHeaders(),
    });
  }

  updateCategory(id: number, category: Category): Observable<Category> {
    return this.http.put<Category>(API_ENDPOINTS.CATEGORIES.UPDATE(id), category, {
      headers: this.getHeaders(),
    });
  }

  deleteCategory(id: number): Observable<void> {
    return this.http.delete<void>(API_ENDPOINTS.CATEGORIES.DELETE(id), {
      headers: this.getHeaders(),
    });
  }

  // ==================== Actors ====================
  getActors(): Observable<Actor[]> {
    return this.http.get<Actor[]>(API_ENDPOINTS.ACTORS.GET_ALL, {
      headers: this.getHeaders(),
    });
  }

  getActorById(id: number): Observable<Actor> {
    return this.http.get<Actor>(API_ENDPOINTS.ACTORS.GET_BY_ID(id), {
      headers: this.getHeaders(),
    });
  }

  createActor(actor: Actor): Observable<Actor> {
    return this.http.post<Actor>(API_ENDPOINTS.ACTORS.CREATE, actor, {
      headers: this.getHeaders(),
    });
  }

  updateActor(id: number, actor: Actor): Observable<Actor> {
    return this.http.put<Actor>(API_ENDPOINTS.ACTORS.UPDATE(id), actor, {
      headers: this.getHeaders(),
    });
  }

  deleteActor(id: number): Observable<void> {
    return this.http.delete<void>(API_ENDPOINTS.ACTORS.DELETE(id), {
      headers: this.getHeaders(),
    });
  }

  // ==================== Languages ====================
  getLanguages(): Observable<Language[]> {
    return this.http.get<Language[]>(API_ENDPOINTS.LANGUAGES.GET_ALL, {
      headers: this.getHeaders(),
    });
  }

  getLanguageById(id: number): Observable<Language> {
    return this.http.get<Language>(API_ENDPOINTS.LANGUAGES.GET_BY_ID(id), {
      headers: this.getHeaders(),
    });
  }

  createLanguage(language: Language): Observable<Language> {
    return this.http.post<Language>(API_ENDPOINTS.LANGUAGES.CREATE, language, {
      headers: this.getHeaders(),
    });
  }

  updateLanguage(id: number, language: Language): Observable<Language> {
    return this.http.put<Language>(API_ENDPOINTS.LANGUAGES.UPDATE(id), language, {
      headers: this.getHeaders(),
    });
  }

  deleteLanguage(id: number): Observable<void> {
    return this.http.delete<void>(API_ENDPOINTS.LANGUAGES.DELETE(id), {
      headers: this.getHeaders(),
    });
  }

  // ==================== Rentals ====================
  getRentals(): Observable<Rental[]> {
    return this.http.get<Rental[]>(API_ENDPOINTS.RENTALS.GET_ALL, {
      headers: this.getHeaders(),
    });
  }

  getRentalById(id: number): Observable<Rental> {
    return this.http.get<Rental>(API_ENDPOINTS.RENTALS.GET_BY_ID(id), {
      headers: this.getHeaders(),
    });
  }

  createRental(rental: Rental): Observable<Rental> {
    return this.http.post<Rental>(API_ENDPOINTS.RENTALS.CREATE, rental, {
      headers: this.getHeaders(),
    });
  }

  updateRental(id: number, rental: Rental): Observable<Rental> {
    return this.http.put<Rental>(API_ENDPOINTS.RENTALS.UPDATE(id), rental, {
      headers: this.getHeaders(),
    });
  }

  returnRental(id: number): Observable<Rental> {
    return this.http.put<Rental>(API_ENDPOINTS.RENTALS.RETURN(id), {}, {
      headers: this.getHeaders(),
    });
  }

  getRentalsByCustomer(customerId: number): Observable<Rental[]> {
    return this.http.get<Rental[]>(
      API_ENDPOINTS.RENTALS.BY_CUSTOMER(customerId),
      {
        headers: this.getHeaders(),
      }
    );
  }

  // ==================== Payments ====================
  getPayments(): Observable<Payment[]> {
    return this.http.get<Payment[]>(API_ENDPOINTS.PAYMENTS.GET_ALL, {
      headers: this.getHeaders(),
    });
  }

  getPaymentById(id: number): Observable<Payment> {
    return this.http.get<Payment>(API_ENDPOINTS.PAYMENTS.GET_BY_ID(id), {
      headers: this.getHeaders(),
    });
  }

  createPayment(payment: Payment): Observable<Payment> {
    return this.http.post<Payment>(API_ENDPOINTS.PAYMENTS.CREATE, payment, {
      headers: this.getHeaders(),
    });
  }

  getPaymentsByCustomer(customerId: number): Observable<Payment[]> {
    return this.http.get<Payment[]>(
      API_ENDPOINTS.PAYMENTS.BY_CUSTOMER(customerId),
      {
        headers: this.getHeaders(),
      }
    );
  }

  // ==================== Customers ====================
  getCustomers(): Observable<Customer[]> {
    return this.http.get<Customer[]>(API_ENDPOINTS.CUSTOMERS.GET_ALL, {
      headers: this.getHeaders(),
    });
  }

  getCustomerById(id: number): Observable<Customer> {
    return this.http.get<Customer>(API_ENDPOINTS.CUSTOMERS.GET_BY_ID(id), {
      headers: this.getHeaders(),
    });
  }

  createCustomer(customer: Customer): Observable<Customer> {
    return this.http.post<Customer>(API_ENDPOINTS.CUSTOMERS.CREATE, customer, {
      headers: this.getHeaders(),
    });
  }

  updateCustomer(id: number, customer: Customer): Observable<Customer> {
    return this.http.put<Customer>(API_ENDPOINTS.CUSTOMERS.UPDATE(id), customer, {
      headers: this.getHeaders(),
    });
  }

  deleteCustomer(id: number): Observable<void> {
    return this.http.delete<void>(API_ENDPOINTS.CUSTOMERS.DELETE(id), {
      headers: this.getHeaders(),
    });
  }

  // ==================== Staff ====================
  getStaff(): Observable<Staff[]> {
    return this.http.get<Staff[]>(API_ENDPOINTS.STAFF.GET_ALL, {
      headers: this.getHeaders(),
    });
  }

  getStaffById(id: number): Observable<Staff> {
    return this.http.get<Staff>(API_ENDPOINTS.STAFF.GET_BY_ID(id), {
      headers: this.getHeaders(),
    });
  }

  createStaff(staff: Staff): Observable<Staff> {
    return this.http.post<Staff>(API_ENDPOINTS.STAFF.CREATE, staff, {
      headers: this.getHeaders(),
    });
  }

  updateStaff(id: number, staff: Staff): Observable<Staff> {
    return this.http.put<Staff>(API_ENDPOINTS.STAFF.UPDATE(id), staff, {
      headers: this.getHeaders(),
    });
  }

  deleteStaff(id: number): Observable<void> {
    return this.http.delete<void>(API_ENDPOINTS.STAFF.DELETE(id), {
      headers: this.getHeaders(),
    });
  }

  // ==================== Stores ====================
  getStores(): Observable<Store[]> {
    return this.http.get<Store[]>(API_ENDPOINTS.STORES.GET_ALL, {
      headers: this.getHeaders(),
    });
  }

  getStoreById(id: number): Observable<Store> {
    return this.http.get<Store>(API_ENDPOINTS.STORES.GET_BY_ID(id), {
      headers: this.getHeaders(),
    });
  }

  createStore(store: Store): Observable<Store> {
    return this.http.post<Store>(API_ENDPOINTS.STORES.CREATE, store, {
      headers: this.getHeaders(),
    });
  }

  updateStore(id: number, store: Store): Observable<Store> {
    return this.http.put<Store>(API_ENDPOINTS.STORES.UPDATE(id), store, {
      headers: this.getHeaders(),
    });
  }

  deleteStore(id: number): Observable<void> {
    return this.http.delete<void>(API_ENDPOINTS.STORES.DELETE(id), {
      headers: this.getHeaders(),
    });
  }

  // ==================== Inventory ====================
  getInventory(): Observable<Inventory[]> {
    return this.http.get<Inventory[]>(API_ENDPOINTS.INVENTORY.GET_ALL, {
      headers: this.getHeaders(),
    });
  }

  getInventoryById(id: number): Observable<Inventory> {
    return this.http.get<Inventory>(API_ENDPOINTS.INVENTORY.GET_BY_ID(id), {
      headers: this.getHeaders(),
    });
  }

  getInventoryByStore(storeId: number): Observable<Inventory[]> {
    return this.http.get<Inventory[]>(
      API_ENDPOINTS.INVENTORY.BY_STORE(storeId),
      {
        headers: this.getHeaders(),
      }
    );
  }

  // ==================== Countries & Cities ====================
  getCountries(): Observable<Country[]> {
    return this.http.get<Country[]>(API_ENDPOINTS.COUNTRIES.GET_ALL, {
      headers: this.getHeaders(),
    });
  }

  getCountryById(id: number): Observable<Country> {
    return this.http.get<Country>(API_ENDPOINTS.COUNTRIES.GET_BY_ID(id), {
      headers: this.getHeaders(),
    });
  }

  getCities(): Observable<City[]> {
    return this.http.get<City[]>(API_ENDPOINTS.CITIES.GET_ALL, {
      headers: this.getHeaders(),
    });
  }

  getCitiesByCountry(countryId: number): Observable<City[]> {
    return this.http.get<City[]>(
      API_ENDPOINTS.CITIES.BY_COUNTRY(countryId),
      {
        headers: this.getHeaders(),
      }
    );
  }

  getCityById(id: number): Observable<City> {
    return this.http.get<City>(API_ENDPOINTS.CITIES.GET_BY_ID(id), {
      headers: this.getHeaders(),
    });
  }

  // ==================== Addresses ====================
  getAddresses(): Observable<Address[]> {
    return this.http.get<Address[]>(API_ENDPOINTS.ADDRESSES.GET_ALL, {
      headers: this.getHeaders(),
    });
  }

  getAddressById(id: number): Observable<Address> {
    return this.http.get<Address>(API_ENDPOINTS.ADDRESSES.GET_BY_ID(id), {
      headers: this.getHeaders(),
    });
  }
}
