import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { BackendAuthService } from '../../services/backend-auth.service';
import { LoginResponse } from '../../models/backend.models';
import { Role } from '../../models';
import { HasRoleDirective } from '../../directives/has-role.directive';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, HasRoleDirective],
  template: `
    <nav class="sticky top-0 z-50 bg-white shadow-md border-b-2 border-primary-100">
      <div class="container-tight py-4 flex items-center justify-between">
        <!-- Logo -->
        <a routerLink="/home" class="flex items-center space-x-2 font-display text-2xl font-bold text-primary-600 hover:text-primary-700 transition-colors">
          <span>🎬</span>
          <span>FilmRent</span>
        </a>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center space-x-6">
          <a routerLink="/home" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }" class="nav-link">Home</a>
          
          <!-- Customer Menu -->
          <div *appHasRole="'CUSTOMER'" class="flex items-center space-x-6">
            <a routerLink="/films" routerLinkActive="active" class="nav-link">Films</a>
            <a routerLink="/rentals" routerLinkActive="active" class="nav-link">My Rentals</a>
            <a routerLink="/payments" routerLinkActive="active" class="nav-link">Payments</a>
          </div>

          <!-- Staff Menu -->
          <div *appHasRole="'STAFF'" class="flex items-center space-x-6">
            <a routerLink="/films/manage" routerLinkActive="active" class="nav-link">Manage Films</a>
            <a routerLink="/inventory" routerLinkActive="active" class="nav-link">Inventory</a>
            <a routerLink="/rentals/manage" routerLinkActive="active" class="nav-link">Rentals</a>
            <a routerLink="/payments/manage" routerLinkActive="active" class="nav-link">Payments</a>
          </div>
        </div>

        <!-- User Section -->
        <div class="flex items-center space-x-4">
          <div *ngIf="currentUser" class="hidden sm:flex items-center space-x-3">
            <div class="text-right">
              <p class="text-sm font-semibold text-dark-900">{{ currentUser.firstName || currentUser.username }}</p>
              <p class="text-xs text-dark-600">Staff Member</p>
            </div>
            <div class="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-accent-500 flex items-center justify-center text-white font-semibold">
              {{ (currentUser.firstName || currentUser.email).charAt(0).toUpperCase() }}
            </div>
          </div>

          <button (click)="logout()" class="btn-sm bg-danger-600 text-white hover:bg-danger-700 transition-colors">
            Logout
          </button>

          <!-- Mobile Menu Toggle -->
          <button (click)="toggleMobileMenu()" class="md:hidden p-2 hover:bg-dark-100 rounded-lg transition-colors">
            <span class="block w-6 h-0.5 bg-dark-900 mb-1.5"></span>
            <span class="block w-6 h-0.5 bg-dark-900 mb-1.5"></span>
            <span class="block w-6 h-0.5 bg-dark-900"></span>
          </button>
        </div>
      </div>

      <!-- Mobile Navigation -->
      <div *ngIf="isMobileMenuOpen" class="md:hidden bg-dark-50 border-t border-dark-200">
        <div class="container-tight py-4 space-y-3">
          <a routerLink="/home" routerLinkActive="active" (click)="toggleMobileMenu()" class="mobile-nav-link">Home</a>
          
          <div *appHasRole="'CUSTOMER'" class="space-y-3">
            <a routerLink="/films" routerLinkActive="active" (click)="toggleMobileMenu()" class="mobile-nav-link">Films</a>
            <a routerLink="/rentals" routerLinkActive="active" (click)="toggleMobileMenu()" class="mobile-nav-link">My Rentals</a>
            <a routerLink="/payments" routerLinkActive="active" (click)="toggleMobileMenu()" class="mobile-nav-link">Payments</a>
          </div>

          <div *appHasRole="'STAFF'" class="space-y-3">
            <a routerLink="/films/manage" routerLinkActive="active" (click)="toggleMobileMenu()" class="mobile-nav-link">Manage Films</a>
            <a routerLink="/inventory" routerLinkActive="active" (click)="toggleMobileMenu()" class="mobile-nav-link">Inventory</a>
            <a routerLink="/rentals/manage" routerLinkActive="active" (click)="toggleMobileMenu()" class="mobile-nav-link">Rentals</a>
            <a routerLink="/payments/manage" routerLinkActive="active" (click)="toggleMobileMenu()" class="mobile-nav-link">Payments</a>
          </div>
        </div>
      </div>
    </nav>

    <style>
      .nav-link {
        @apply px-3 py-2 text-dark-700 hover:text-primary-600 font-medium transition-colors rounded-lg hover:bg-primary-50;
      }

      .mobile-nav-link {
        @apply block px-4 py-2 text-dark-700 hover:text-primary-600 font-medium transition-colors rounded-lg hover:bg-white;
      }

      :host-context(.active) .nav-link {
        @apply text-primary-600 bg-primary-50;
      }
    </style>
  `,
})
export class NavbarComponent implements OnInit {
  currentUser: LoginResponse | null = null;
  isMobileMenuOpen = false;

  constructor(
    private authService: BackendAuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    this.authService.getCurrentUser$().subscribe((user) => {
      this.currentUser = user;
    });
  }

  logout(): void {
    this.authService.signOut();
    this.router.navigate(['/sign-in']);
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }
}
