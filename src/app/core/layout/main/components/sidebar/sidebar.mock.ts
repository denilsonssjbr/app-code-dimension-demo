export interface ChildrenItem {
  isActive: boolean;
  items: Item[];
}

export interface Item {
  id: string;
  label: string;
  icon: string;
  uri: string;
  children?: ChildrenItem;
}

export const ITEMS: Item[] = [
  {
    id: 'home',
    label: 'Home',
    icon: 'home',
    uri: 'dashboard',
  },
  {
    id: 'transactions',
    label: 'Transactions',
    icon: 'shopping_cart',
    uri: 'dashboard/transactions',
    children: {
      isActive: false,
      items: [
        {
          id: 'list_transactions',
          label: 'List Transactions',
          icon: 'add',
          uri: '',
        },
        {
          id: 'create_transaction',
          label: 'Create Transaction',
          icon: 'add',
          uri: 'create',
        },
        {
          id: 'edit_transaction',
          label: 'Edit Transaction',
          icon: 'edit_note',
          uri: 'edit',
        },
      ]
    }
  },
  {
    id: 'tasks',
    label: 'Task',
    icon: 'task',
    uri: '/dashboard/tasks',
    children: {
      isActive: false,
      items: [
        {
          id: 'list_tasks',
          label: 'List Tasks',
          icon: 'add',
          uri: '',
        },
        {
          id: 'create_task',
          label: 'Create Task',
          icon: 'edit_note',
          uri: 'create',
        },
      ]
    }
  },
  {
    id: 'users',
    label: 'Users',
    icon: 'account_circle',
    uri: 'dashboard/users',
    children: {
      isActive: false,
      items: [
        {
          id: 'list_users',
          label: 'List Users',
          icon: 'groups_3',
          uri: '',
        },
        {
          id: 'create_user',
          label: 'Create User',
          icon: 'add',
          uri: 'create',
        },
      ]
    }
  },
  {
    id: 'maps',
    label: 'Maps',
    icon: 'map',
    uri: 'dashboard/maps',
    children: {
      isActive: false,
      items: [
        {
          id: 'maps',
          label: 'List Points',
          icon: 'groups_3',
          uri: '',
        },
      ]
    }
  },
];
