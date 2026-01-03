import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ApiService } from '../../../services/api.service';
import { CartService } from '../../../services/cart.service';
import { Film, Actor, Category, Language } from '../../../models';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-films',
  templateUrl: './films.component.html',
  styleUrls: ['./films.component.scss']
})
export class FilmsComponent implements OnInit {
  films: Film[] = [];
  filteredFilms: Film[] = [];
  isLoading = true;
  errorMessage = '';

  actors: Actor[] = [];
  categories: Category[] = [];
  languages: Language[] = [];

  filterForm!: FormGroup;

  constructor(
    private apiService: ApiService,
    private cartService: CartService,
    private router: Router,
    private snackBar: MatSnackBar,
    private fb: FormBuilder
  ) {
    this.filterForm = this.fb.group({
      searchTerm: [''],
      selectedActor: [''],
      selectedCategory: [''],
      selectedLanguage: [''],
      minRating: [''],
      minYear: [''],
      maxPrice: ['']
    });
  }

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.isLoading = true;
    this.apiService.getAllFilms().subscribe({
      next: (data) => {
        this.films = data;
        this.applyFilters();
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = 'Failed to load films. Please try again.';
        this.isLoading = false;
      }
    });

    this.apiService.getAllLanguages().subscribe({
      next: (data) => {
        this.languages = data;
      },
      error: () => { }
    });
  }

  applyFilters(): void {
    const filters = this.filterForm.value;
    this.filteredFilms = this.films.filter(film => {
      const matchesSearch = !filters.searchTerm ||
        film.title.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        film.description.toLowerCase().includes(filters.searchTerm.toLowerCase());

      const matchesLanguage = !filters.selectedLanguage ||
        film.language?.languageId === parseInt(filters.selectedLanguage);

      const matchesPrice = !filters.maxPrice ||
        film.rentalRate <= parseFloat(filters.maxPrice);

      const matchesYear = !filters.minYear ||
        film.releaseYear >= parseInt(filters.minYear);

      return matchesSearch && matchesLanguage && matchesPrice && matchesYear;
    });
  }

  addToCart(film: Film): void {
    const rentalDate = new Date();
    const returnDate = new Date();
    returnDate.setDate(returnDate.getDate() + 7);

    this.cartService.addToCart(film, 1, rentalDate, returnDate);
    this.snackBar.open(`${film.title} added to cart!`, 'Close', { duration: 3000 });
  }

  viewDetails(filmId: number): void {
    this.router.navigate(['/films', filmId]);
  }
}
