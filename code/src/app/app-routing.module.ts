import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { RoleGuard } from './guards/role.guard';

const routes: Routes = [
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'films',
    loadChildren: () => import('./features/customer/films/films.module').then(m => m.FilmsModule),
    canActivate: [RoleGuard],
    data: { role: 'CUSTOMER' }
  },
  {
    path: 'films/:id',
    loadChildren: () => import('./features/customer/film-detail/film-detail.module').then(m => m.FilmDetailModule),
    canActivate: [RoleGuard],
    data: { role: 'CUSTOMER' }
  },
  {
    path: 'films/manage',
    loadChildren: () => import('./features/staff/films-manage/films-manage.module').then(m => m.FilmsManageModule),
    canActivate: [RoleGuard],
    data: { role: 'STAFF' }
  },
  {
    path: 'cart',
    loadChildren: () => import('./features/customer/cart/cart.module').then(m => m.CartModule),
    canActivate: [RoleGuard],
    data: { role: 'CUSTOMER' }
  },
  {
    path: 'rentals',
    loadChildren: () => import('./features/customer/rentals/rentals.module').then(m => m.RentalsModule),
    canActivate: [RoleGuard],
    data: { role: 'CUSTOMER' }
  },
  {
    path: 'rentals/manage',
    loadChildren: () => import('./features/staff/rentals-manage/rentals-manage.module').then(m => m.RentalsManageModule),
    canActivate: [RoleGuard],
    data: { role: 'STAFF' }
  },
  {
    path: 'payment',
    loadChildren: () => import('./features/customer/payment/payment.module').then(m => m.PaymentModule),
    canActivate: [RoleGuard],
    data: { role: 'CUSTOMER' }
  },
  {
    path: 'payment/manage',
    loadChildren: () => import('./features/staff/payment-manage/payment-manage.module').then(m => m.PaymentManageModule),
    canActivate: [RoleGuard],
    data: { role: 'STAFF' }
  },
  {
    path: 'inventory',
    loadChildren: () => import('./features/staff/inventory/inventory.module').then(m => m.InventoryModule),
    canActivate: [RoleGuard],
    data: { role: 'STAFF' }
  },
  {
    path: 'customers/manage',
    loadChildren: () => import('./features/staff/customers-manage/customers-manage.module').then(m => m.CustomersManageModule),
    canActivate: [RoleGuard],
    data: { role: 'STAFF' }
  },
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: '/login'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
