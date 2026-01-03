import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { FilmService } from '../../services/film.service';
import { Film, Role, User } from '../../models';
import { HasRoleDirective } from '../../directives/has-role.directive';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, HasRoleDirective],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements OnInit {
  currentUser: User | null = null;
  featuredFilms: Film[] = [];
  roleEnum = Role;
  selectedRole: Role | null = null;

  constructor(
    private authService: AuthService,
    private filmService: FilmService
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    this.selectedRole = this.currentUser?.role || null;

    this.authService.currentUser$.subscribe((user) => {
      this.currentUser = user;
      this.selectedRole = user?.role || null;
    });

    this.filmService.getFilms().subscribe((films) => {
      this.featuredFilms = films.slice(0, 5);
    });
  }
}
