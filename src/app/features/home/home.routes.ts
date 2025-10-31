import { Routes } from '@angular/router';

import {MainLayout} from '~/core/layout/main/main.layout';
import {HomePage} from '~/features/home/pages/home/home.page';
import {CreateNewTransactionPage} from '~/features/home/pages/create-new-transaction/create-new-transaction.page';

const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        pathMatch: 'full',
        component: HomePage
      },
      {
        path: 'create',
        pathMatch: 'full',
        component: CreateNewTransactionPage
      }
    ]
  }
];

export default routes;
