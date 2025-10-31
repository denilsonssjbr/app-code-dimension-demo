import { Routes } from '@angular/router';

import {MainLayout} from '~/core/layout/main/main.layout';
import {TransactionsListPage} from '~/features/transactions/pages/transactions-list/transactions-list.page';
import {
  CreateNewTransactionPage
} from '~/features/transactions/pages/create-new-transaction/create-new-transaction.page';
import {EditTransactionPage} from '~/features/transactions/pages/edit-transaction/edit-transaction.page';
import {getTransactionByIdResolver} from '~/features/transactions/resolvers/get-transaction-by-id-resolver';
import {
  CreateOrEditTransactionPage
} from '~/features/transactions/pages/create-or-edit-transaction/create-or-edit-transaction.page';
import {NotFoundPage} from '~/features/not-found/pages/not-found/not-found.page';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('~/core/layout/main/main.layout').then(m => m.MainLayout),
    children: [
      {
        path: '',
        component: TransactionsListPage
      },
      {
        path: 'create-or-edit/:id',
        loadComponent: () =>
          import('~/features/transactions/pages/create-new-transaction/create-new-transaction.page')
            .then(m => m.CreateNewTransactionPage),
        resolve: {
          transaction: getTransactionByIdResolver,
        }
      },
      {
        path: 'create',
        loadComponent: () =>
          import('~/features/transactions/pages/create-new-transaction/create-new-transaction.page')
            .then(m => m.CreateNewTransactionPage),
      },
      {
        path: '**',
        component: NotFoundPage
      },
    ]
  }
];

export default routes;
