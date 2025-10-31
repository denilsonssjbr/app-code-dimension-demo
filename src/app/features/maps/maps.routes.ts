import {Routes} from '@angular/router';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('~/core/layout/main/main.layout').then(m => m.MainLayout),
    children: [
      {
        path: '',
        loadComponent: () => import('~/features/maps/pages/maps/maps.page').then(m => m.MapsPage),
      }
    ]
  }
];

export default routes;
