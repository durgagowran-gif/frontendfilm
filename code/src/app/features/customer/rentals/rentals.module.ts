import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { RentalsComponent } from './rentals.component';

const routes: Routes = [{ path: '', component: RentalsComponent }];

@NgModule({
  declarations: [RentalsComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    MatTableModule,
    MatProgressSpinnerModule,
    MatIconModule
  ]
})
export class RentalsModule { }
