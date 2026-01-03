import { Routes } from '@angular/router';
import { Role } from './models';

// Import lazy-loaded components
import { SignInComponent } from './pages/sign-in/sign-in.component';
import { HomeComponent } from './pages/home/home.component';
import { FilmsComponent } from './pages/films/films.component';
import { FilmDetailsComponent } from './pages/film-details/film-details.component';
import { FilmsManageComponent } from './pages/films-manage/films-manage.component';
import { RentalsComponent } from './pages/rentals/rentals.component';
import { RentalsManageComponent } from './pages/rentals-manage/rentals-manage.component';
import { PaymentsComponent } from './pages/payments/payments.component';
import { PaymentsManageComponent } from './pages/payments-manage/payments-manage.component';
import { InventoryComponent } from './pages/inventory/inventory.component';
import { PlaceholderComponent } from './pages/placeholder/placeholder.component';
import { AuthGuardService } from './guards/auth.guard';
import { RoleGuardService } from './guards/role.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full',
  },
  {
    path: 'sign-in',
    component: SignInComponent,
  },
  {
    path: 'home',
    component: HomeComponent,
  },
  // Staff routes (must come before customer routes to avoid route conflicts)
  {
    path: 'films/manage',
    component: FilmsManageComponent,
    canActivate: [AuthGuardService],
    data: { role: Role.STAFF },
  },
  {
    path: 'inventory',
    component: InventoryComponent,
    canActivate: [AuthGuardService],
    data: { role: Role.STAFF },
  },
  {
    path: 'rentals/manage',
    component: RentalsManageComponent,
    canActivate: [AuthGuardService],
    data: { role: Role.STAFF },
  },
  {
    path: 'payments/manage',
    component: PaymentsManageComponent,
    canActivate: [AuthGuardService],
    data: { role: Role.STAFF },
  },
  // Customer routes
  {
    path: 'films',
    component: FilmsComponent,
    canActivate: [AuthGuardService],
    data: { role: Role.CUSTOMER },
  },
  {
    path: 'films/:id',
    component: FilmDetailsComponent,
    canActivate: [AuthGuardService],
    data: { role: Role.CUSTOMER },
  },
  {
    path: 'rentals',
    component: RentalsComponent,
    canActivate: [AuthGuardService],
    data: { role: Role.CUSTOMER },
  },
  {
    path: 'payments',
    component: PaymentsComponent,
    canActivate: [AuthGuardService],
    data: { role: Role.CUSTOMER },
  },
  // Catch-all
  {
    path: '**',
    component: PlaceholderComponent,
  },
];
