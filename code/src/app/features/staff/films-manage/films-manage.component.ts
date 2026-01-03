import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../../services/api.service';
import { Film, FilmDto } from '../../../models';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-films-manage',
  templateUrl: './films-manage.component.html',
  styleUrls: ['./films-manage.component.scss']
})
export class FilmsManageComponent implements OnInit {
  films: Film[] = [];
  isLoading = true;
  filmForm!: FormGroup;
  displayedColumns: string[] = ['title', 'releaseYear', 'rentalRate', 'actions'];

  constructor(
    private apiService: ApiService,
    private fb: FormBuilder,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {
    this.filmForm = this.fb.group({
      title: ['', [Validators.required]],
      description: ['', [Validators.required]],
      releaseYear: ['', [Validators.required]],
      rentalDuration: ['', [Validators.required]],
      rentalRate: ['', [Validators.required, Validators.min(0)]],
      length: ['', [Validators.required, Validators.min(0)]],
      replacementCost: ['', [Validators.required, Validators.min(0)]],
      rating: ['G', [Validators.required]],
      languageId: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.loadFilms();
  }

  loadFilms(): void {
    this.apiService.getAllFilms().subscribe({
      next: (data) => {
        this.films = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.snackBar.open('Failed to load films', 'Close', { duration: 3000 });
        this.isLoading = false;
      }
    });
  }

  createFilm(): void {
    if (!this.filmForm.valid) {
      this.snackBar.open('Please fill in all required fields', 'Close', { duration: 3000 });
      return;
    }

    const filmDto: FilmDto = this.filmForm.value;
    this.apiService.createFilm(filmDto).subscribe({
      next: (data) => {
        this.films.push(data);
        this.filmForm.reset({ rating: 'G' });
        this.snackBar.open('Film created successfully!', 'Close', { duration: 3000 });
      },
      error: (err) => {
        this.snackBar.open('Failed to create film', 'Close', { duration: 3000 });
      }
    });
  }

  deleteFilm(filmId: number): void {
    if (confirm('Are you sure you want to delete this film?')) {
      this.apiService.deleteFilm(filmId).subscribe({
        next: () => {
          this.films = this.films.filter(f => f.filmId !== filmId);
          this.snackBar.open('Film deleted successfully!', 'Close', { duration: 3000 });
        },
        error: (err) => {
          this.snackBar.open('Failed to delete film', 'Close', { duration: 3000 });
        }
      });
    }
  }
}
