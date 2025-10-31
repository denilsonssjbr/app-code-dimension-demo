import {Routes} from '@angular/router';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('~/core/layout/main/main.layout').then(m => m.MainLayout),
    children: [
      {
        path: '',
        loadComponent: () => import('~/features/users/pages/list-users/list-users.page').then(m => m.ListUsersPage),
      }
    ]
  }
];

export default routes;
