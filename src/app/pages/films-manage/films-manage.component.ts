import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FilmService } from '../../services/film.service';
import { Film, FilmCreateRequest, Category, Language, Actor } from '../../models';

@Component({
  selector: 'app-films-manage',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './films-manage.component.html',
  styleUrls: ['./films-manage.component.css'],
})
export class FilmsManageComponent implements OnInit {
  films: Film[] = [];
  categories: Category[] = [];
  languages: Language[] = [];
  actors: Actor[] = [];

  isLoading = false;
  showForm = false;
  editingId: number | null = null;

  // Form fields
  formData: FilmCreateRequest = {
    title: '',
    description: '',
    releaseYear: new Date().getFullYear(),
    rating: 5,
    price: 4.99,
    duration: 120,
    posterUrl: '',
    directors: [],
    actorIds: [],
    categoryIds: [],
    languageIds: [],
  };

  selectedActors: number[] = [];
  selectedCategories: number[] = [];
  selectedLanguages: number[] = [];

  constructor(private filmService: FilmService) {}

  ngOnInit(): void {
    this.loadFilms();
    this.loadFilterOptions();
  }

  private loadFilms(): void {
    this.isLoading = true;
    this.filmService.getFilms().subscribe({
      next: (films) => {
        this.films = films;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      },
    });
  }

  private loadFilterOptions(): void {
    this.filmService.getCategories().subscribe((categories) => {
      this.categories = categories;
    });

    this.filmService.getLanguages().subscribe((languages) => {
      this.languages = languages;
    });

    this.filmService.getActors().subscribe((actors) => {
      this.actors = actors;
    });
  }

  openForm(film?: Film): void {
    if (film) {
      this.editingId = film.id;
      this.formData = {
        title: film.title,
        description: film.description || '',
        releaseYear: film.releaseYear,
        rating: film.rating,
        price: film.price,
        duration: film.duration || 120,
        posterUrl: film.posterUrl || '',
        directors: film.directors || [],
      };
      this.selectedActors = film.actors?.map((a) => a.id) || [];
      this.selectedCategories = film.categories?.map((c) => c.id) || [];
      this.selectedLanguages = film.languages?.map((l) => l.id) || [];
    } else {
      this.editingId = null;
      this.formData = {
        title: '',
        description: '',
        releaseYear: new Date().getFullYear(),
        rating: 5,
        price: 4.99,
        duration: 120,
        posterUrl: '',
        directors: [],
      };
      this.selectedActors = [];
      this.selectedCategories = [];
      this.selectedLanguages = [];
    }
    this.showForm = true;
  }

  closeForm(): void {
    this.showForm = false;
  }

  toggleActor(actorId: number): void {
    const index = this.selectedActors.indexOf(actorId);
    if (index > -1) {
      this.selectedActors.splice(index, 1);
    } else {
      this.selectedActors.push(actorId);
    }
  }

  toggleCategory(categoryId: number): void {
    const index = this.selectedCategories.indexOf(categoryId);
    if (index > -1) {
      this.selectedCategories.splice(index, 1);
    } else {
      this.selectedCategories.push(categoryId);
    }
  }

  toggleLanguage(languageId: number): void {
    const index = this.selectedLanguages.indexOf(languageId);
    if (index > -1) {
      this.selectedLanguages.splice(index, 1);
    } else {
      this.selectedLanguages.push(languageId);
    }
  }

  saveFilm(): void {
    if (!this.formData.title || !this.formData.releaseYear) {
      alert('Please fill in required fields');
      return;
    }

    const request: FilmCreateRequest = {
      ...this.formData,
      actorIds: this.selectedActors,
      categoryIds: this.selectedCategories,
      languageIds: this.selectedLanguages,
    };

    if (this.editingId) {
      this.filmService.updateFilm({ id: this.editingId, ...request }).subscribe({
        next: () => {
          this.loadFilms();
          this.closeForm();
          alert('Film updated successfully!');
        },
        error: () => {
          alert('Failed to update film');
        },
      });
    } else {
      this.filmService.createFilm(request).subscribe({
        next: () => {
          this.loadFilms();
          this.closeForm();
          alert('Film created successfully!');
        },
        error: () => {
          alert('Failed to create film');
        },
      });
    }
  }

  deleteFilm(id: number): void {
    if (confirm('Are you sure you want to delete this film?')) {
      this.filmService.deleteFilm(id).subscribe({
        next: () => {
          this.loadFilms();
          alert('Film deleted successfully!');
        },
        error: () => {
          alert('Failed to delete film');
        },
      });
    }
  }
}
