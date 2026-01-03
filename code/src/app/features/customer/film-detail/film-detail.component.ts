import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../../services/api.service';
import { CartService } from '../../../services/cart.service';
import { Film } from '../../../models';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-film-detail',
  templateUrl: './film-detail.component.html',
  styleUrls: ['./film-detail.component.scss']
})
export class FilmDetailComponent implements OnInit {
  film: Film | null = null;
  isLoading = true;
  errorMessage = '';
  rentalDays = 7;

  constructor(
    private route: ActivatedRoute,
    private apiService: ApiService,
    private cartService: CartService,
    private snackBar: MatSnackBar,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadFilm(parseInt(id));
    }
  }

  loadFilm(id: number): void {
    this.apiService.getFilmById(id).subscribe({
      next: (data) => {
        this.film = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = 'Failed to load film details';
        this.isLoading = false;
      }
    });
  }

  addToCart(): void {
    if (this.film) {
      const rentalDate = new Date();
      const returnDate = new Date();
      returnDate.setDate(returnDate.getDate() + this.rentalDays);

      this.cartService.addToCart(this.film, 1, rentalDate, returnDate);
      this.snackBar.open(`${this.film.title} added to cart!`, 'Close', { duration: 3000 });
    }
  }

  goBack(): void {
    this.router.navigate(['/films']);
  }

  getTotalCost(): number {
    if (this.film) {
      return this.film.rentalRate * this.rentalDays;
    }
    return 0;
  }
}
