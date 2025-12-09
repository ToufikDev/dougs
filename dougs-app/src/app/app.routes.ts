import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then(m => m.Home)
  },
  {
    path: 'company/:company_id',
    loadComponent: () => import('./pages/company-details/company-details').then(m => m.CompanyDetails)
  },
];
