import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BackendAuthService } from '../../services/backend-auth.service';
import { Role } from '../../models';

@Component({
  selector: 'app-sign-in',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-primary-600 via-primary-500 to-accent-600 flex items-center justify-center p-4">
      <!-- Background decoration -->
      <div class="absolute inset-0 overflow-hidden">
        <div class="absolute -top-40 -right-40 w-80 h-80 bg-white opacity-5 rounded-full blur-3xl"></div>
        <div class="absolute top-1/2 -left-40 w-80 h-80 bg-white opacity-5 rounded-full blur-3xl"></div>
      </div>

      <div class="relative w-full max-w-md">
        <!-- Logo Section -->
        <div class="text-center mb-8">
          <div class="inline-flex items-center space-x-3 bg-white rounded-full px-6 py-3 shadow-lg">
            <span class="text-4xl">🎬</span>
            <span class="font-display text-2xl font-bold text-primary-600">FilmRent</span>
          </div>
          <p class="text-white text-sm mt-4 opacity-90">Your premier film rental platform</p>
        </div>

        <!-- Role Selection -->
        <div class="mb-8">
          <p class="text-white text-center font-medium mb-4">Choose your role:</p>
          <div class="grid grid-cols-2 gap-4">
            <button
              (click)="selectRole(roleEnum.CUSTOMER)"
              [class.selected]="selectedRole === roleEnum.CUSTOMER"
              class="role-card"
            >
              <div class="text-3xl mb-2">👤</div>
              <span class="font-semibold">Customer</span>
              <p class="text-xs opacity-70 mt-1">Browse & rent films</p>
            </button>
            <button
              (click)="selectRole(roleEnum.STAFF)"
              [class.selected]="selectedRole === roleEnum.STAFF"
              class="role-card"
            >
              <div class="text-3xl mb-2">👨‍💼</div>
              <span class="font-semibold">Staff</span>
              <p class="text-xs opacity-70 mt-1">Manage films & inventory</p>
            </button>
          </div>
        </div>

        <!-- Sign In Form -->
        <form (ngSubmit)="signIn()" class="space-y-5 bg-white rounded-2xl p-8 shadow-2xl">
          <div>
            <label class="label-text">Email Address</label>
            <input
              type="email"
              [(ngModel)]="email"
              name="email"
              class="input-field"
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label class="label-text">Password</label>
            <input
              type="password"
              [(ngModel)]="password"
              name="password"
              class="input-field"
              placeholder="••••••••"
              required
            />
            <p class="text-xs text-dark-600 mt-2">Demo: Use any email/password</p>
          </div>

          <div *ngIf="errorMessage" class="bg-danger-50 border border-danger-300 text-danger-700 px-4 py-3 rounded-lg text-sm">
            {{ errorMessage }}
          </div>

          <button
            type="submit"
            [disabled]="isLoading() || !selectedRole"
            class="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span *ngIf="!isLoading()">Sign In as {{ selectedRole }}</span>
            <span *ngIf="isLoading()" class="flex items-center justify-center space-x-2">
              <svg class="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Signing in...</span>
            </span>
          </button>

          <div class="relative">
            <div class="absolute inset-0 flex items-center">
              <div class="w-full border-t border-dark-200"></div>
            </div>
            <div class="relative flex justify-center text-sm">
              <span class="px-2 bg-white text-dark-500">Demo credentials</span>
            </div>
          </div>

          <div class="bg-dark-50 rounded-lg p-4 text-sm text-dark-700">
            <p class="font-semibold mb-2">👉 Try these credentials:</p>
            <ul class="space-y-1 text-xs">
              <li><strong>Email:</strong> customer@example.com</li>
              <li><strong>Password:</strong> password123</li>
              <li class="text-dark-600 mt-2">Or use any email/password combination for demo</li>
            </ul>
          </div>
        </form>

        <!-- Footer Links -->
        <p class="text-center text-white text-sm mt-6 opacity-90">
          This is a demo application. No real data is stored.
        </p>
      </div>
    </div>

    <style>
      .role-card {
        @apply relative flex flex-col items-center justify-center py-6 px-4 rounded-xl bg-white/20 backdrop-blur text-white border-2 border-white/30 hover:border-white/60 transition-all duration-300 cursor-pointer hover:bg-white/30 hover:scale-105;
      }

      .role-card.selected {
        @apply border-white bg-white/40 shadow-lg shadow-white/20 scale-105;
      }
    </style>
  `,
})
export class SignInComponent {
  email = 'customer@example.com';
  password = 'password123';
  selectedRole: Role | null = null;
  isLoading = signal(false);
  errorMessage = '';
  roleEnum = Role;

  constructor(
    private authService: BackendAuthService,
    private router: Router
  ) {}

  selectRole(role: Role): void {
    this.selectedRole = role;
    this.errorMessage = '';
  }

  signIn(): void {
    if (!this.email || !this.password || !this.selectedRole) {
      this.errorMessage = 'Please fill in all fields and select a role';
      return;
    }

    this.isLoading.set(true);
    this.errorMessage = '';

    // Use email as username (or adjust based on your backend)
    this.authService.signIn(this.email, this.password, this.selectedRole).subscribe({
      next: (response) => {
        this.isLoading.set(false);
        this.router.navigate(['/home']);
      },
      error: (error) => {
        this.isLoading.set(false);
        console.error('Sign in error:', error);
        this.errorMessage = error?.error?.message || 'Sign in failed. Please try again.';
      },
    });
  }
}
