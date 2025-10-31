import { Routes } from '@angular/router';

import {TaskListPage} from '~/features/tasks/pages/task-list/task-list.page';
import {MainLayout} from '~/core/layout/main/main.layout';
import {CreateNewTaskPage} from '~/features/tasks/pages/create-new-task/create-new-task.page';

const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        component: TaskListPage
      },
      {
        path: 'create',
        component: CreateNewTaskPage
      }
    ]
  }
];

export default routes;
