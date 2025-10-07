import { Routes } from '@angular/router';
export const routes: Routes = [
{ path: '', pathMatch: 'full', redirectTo: 'home' },
{ path: 'home',
loadComponent: () =>
import('./shared/ui/home/home').then(m => m.Home) },
{ path: 'auth',
loadChildren: () => import('./features/auth/routes').then(m => m.AUTH_ROUTES) },
{ path: '**', redirectTo: 'home' },
];