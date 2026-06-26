import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'sales', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./features/login/login').then((m) => m.Login)
  },
  {
    path: 'sales',
    canActivate: [authGuard],
    loadComponent: () => import('./features/sales/sales-list/sales-list').then((m) => m.SalesList)
  },
  {
    path: 'sales/new',
    canActivate: [authGuard],
    loadComponent: () => import('./features/sales/sale-form/sale-form').then((m) => m.SaleForm)
  },
  {
    path: 'sales/:id',
    canActivate: [authGuard],
    loadComponent: () => import('./features/sales/sale-form/sale-form').then((m) => m.SaleForm)
  },
  { path: '**', redirectTo: 'sales' }
];
