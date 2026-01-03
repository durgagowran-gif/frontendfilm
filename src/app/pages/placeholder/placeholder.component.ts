import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-placeholder',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen bg-dark-50 flex items-center justify-center p-4">
      <div class="text-center max-w-md">
        <div class="text-6xl mb-6">🚧</div>
        <h1 class="text-3xl font-bold text-dark-900 mb-4">Page Under Development</h1>
        <p class="text-dark-600 mb-8">This page is coming soon. Check back later!</p>
        <div class="flex gap-4 justify-center">
          <a routerLink="/home" class="btn-primary">Go Home</a>
          <a routerLink="/films" class="btn-secondary">Browse Films</a>
        </div>
      </div>
    </div>
  `,
})
export class PlaceholderComponent {}
