import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FilmService } from '../../services/film.service';
import { RentalService } from '../../services/rental.service';
import { AuthService } from '../../services/auth.service';
import { Film } from '../../models';

@Component({
  selector: 'app-film-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './film-details.component.html',
})
export class FilmDetailsComponent implements OnInit {
  film: Film | null = null;
  isLoading = true;

  constructor(
    private route: ActivatedRoute,
    private filmService: FilmService,
    private rentalService: RentalService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadFilm(parseInt(id));
    }
  }

  private loadFilm(id: number): void {
    this.filmService.getFilmById(id).subscribe({
      next: (film) => {
        this.film = film || null;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      },
    });
  }

  rentFilm(): void {
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser || !this.film) return;

    this.rentalService.createRental({ filmId: this.film.id, customerId: currentUser.id }).subscribe({
      next: () => {
        alert('Film rented successfully!');
      },
      error: () => {
        alert('Failed to rent film');
      },
    });
  }
}
