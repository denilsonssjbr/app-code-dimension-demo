import { Routes } from '@angular/router';
import {NotFoundPage} from '~/features/not-found/pages/not-found/not-found.page';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard/transactions',
    pathMatch: 'full',
  },
  {
    path: 'dashboard',
    loadChildren: () => import('~/features/home/home.routes')
  },
  {
    path: 'dashboard/tasks',
    loadChildren: () => import('~/features/tasks/tasks.routes')
  },
  {
    path: 'dashboard/transactions',
    loadChildren: () => import('~/features/transactions/transactions.routes')
  },
  {
    path: 'dashboard/maps',
    loadChildren: () => import('~/features/maps/maps.routes')
  },
  {
    path: 'dashboard/users',
    loadChildren: () => import('~/features/users/users.routes')
  },
  {
    path: '**',
    component: NotFoundPage,
  }
];
