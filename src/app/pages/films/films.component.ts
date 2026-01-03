import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { BackendApiService } from '../../services/backend-api.service';
import { BackendAuthService } from '../../services/backend-auth.service';
import { Film, Category, Language, Actor, Rental } from '../../../app/models/backend.models';

@Component({
  selector: 'app-films',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './films.component.html',
  styleUrls: ['./films.component.css'],
})
export class FilmsComponent implements OnInit {
  films: Film[] = [];
  filteredFilms: Film[] = [];
  categories: Category[] = [];
  languages: Language[] = [];
  actors: Actor[] = [];

  // Filter values
  searchTitle = '';
  selectedCategory: number | null = null;
  selectedLanguage: number | null = null;
  selectedActor: number | null = null;
  minRating = 0;
  maxRating = 10;
  minPrice = 0;
  maxPrice = 10;
  selectedYear: number | null = null;

  isLoading = false;
  showFilters = false;
  rentalInProgress = false;

  constructor(
    private backendApi: BackendApiService,
    private authService: BackendAuthService
  ) {}

  ngOnInit(): void {
    this.loadFilms();
    this.loadFilterOptions();
  }

  private loadFilms(): void {
    this.isLoading = true;
    this.backendApi.getFilms().subscribe({
      next: (films) => {
        this.films = films;
        this.filteredFilms = films;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading films:', error);
        this.isLoading = false;
      },
    });
  }

  private loadFilterOptions(): void {
    this.backendApi.getCategories().subscribe({
      next: (categories) => {
        this.categories = categories;
      },
      error: (error) => console.error('Error loading categories:', error),
    });

    this.backendApi.getLanguages().subscribe({
      next: (languages) => {
        this.languages = languages;
      },
      error: (error) => console.error('Error loading languages:', error),
    });

    this.backendApi.getActors().subscribe({
      next: (actors) => {
        this.actors = actors;
      },
      error: (error) => console.error('Error loading actors:', error),
    });
  }

  applyFilters(): void {
    // Simple client-side filtering
    this.filteredFilms = this.films.filter((film) => {
      const matchesTitle = !this.searchTitle || film.title.toLowerCase().includes(this.searchTitle.toLowerCase());
      const matchesCategory =
        !this.selectedCategory ||
        (film.categories && film.categories.some((c) => c.categoryId === this.selectedCategory));
      const matchesLanguage =
        !this.selectedLanguage ||
        (film.languages && film.languages.some((l) => l.languageId === this.selectedLanguage));
      const matchesActor =
        !this.selectedActor ||
        (film.actors && film.actors.some((a) => a.actorId === this.selectedActor));
      const matchesYear = !this.selectedYear || film.releaseYear === this.selectedYear;
      const matchesPrice =
        film.rentalPrice >= this.minPrice && film.rentalPrice <= this.maxPrice;

      return (
        matchesTitle &&
        matchesCategory &&
        matchesLanguage &&
        matchesActor &&
        matchesYear &&
        matchesPrice
      );
    });
  }

  resetFilters(): void {
    this.searchTitle = '';
    this.selectedCategory = null;
    this.selectedLanguage = null;
    this.selectedActor = null;
    this.minRating = 0;
    this.maxRating = 10;
    this.minPrice = 0;
    this.maxPrice = 10;
    this.selectedYear = null;

    this.applyFilters();
  }

  rentFilm(filmId: number): void {
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser) {
      alert('Please sign in first');
      return;
    }

    this.rentalInProgress = true;
    // Note: You'll need to fetch inventory first to create a proper rental
    // For now, create a minimal rental object
    const rental: Rental = {
      rentalId: 0,
      rentalDate: new Date(),
      inventory: {} as any,
      customer: {} as any,
      staff: {} as any,
      lastUpdate: new Date(),
    };

    this.backendApi.createRental(rental).subscribe({
      next: () => {
        this.rentalInProgress = false;
        alert('Film rented successfully!');
      },
      error: (error) => {
        this.rentalInProgress = false;
        console.error('Rental error:', error);
        alert('Failed to rent film. Please try again.');
      },
    });
  }

  toggleFilters(): void {
    this.showFilters = !this.showFilters;
  }
}
