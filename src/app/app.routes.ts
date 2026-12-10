import { Routes } from '@angular/router';
import { authGuard } from './auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then((m) => m.LoginComponent),
  },
  {
    path: 'dashBoard',
    loadComponent: () => import('./pages/dashBoard/dashBoard').then((m) => m.DashBoardComponent),
    canActivate: [authGuard],
  },
  { path: '**', redirectTo: 'login' },
];
