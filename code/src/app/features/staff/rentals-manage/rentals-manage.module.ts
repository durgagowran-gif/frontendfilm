import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { RentalsManageComponent } from './rentals-manage.component';

const routes: Routes = [{ path: '', component: RentalsManageComponent }];

@NgModule({
  declarations: [RentalsManageComponent],
  imports: [CommonModule, RouterModule.forChild(routes), MatCardModule, MatTableModule]
})
export class RentalsManageModule { }
