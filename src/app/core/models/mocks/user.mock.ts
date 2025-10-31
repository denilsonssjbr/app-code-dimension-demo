import {UserDto} from '~/core/models/interfaces/user';

export const users: UserDto[] = [
  {
    id: 1,
    name: "Joe Doe",
    username: "joe_doe",
    isActive: true,
    createdAt: new Date(),
  },
  {
    id: 2,
    name: "Mary Jane",
    username: "mary_jane",
    isActive: true,
    createdAt: new Date(),
  },
  {
    id: 3,
    name: "Peter Quill",
    username: "peter_quill",
    isActive: false,
    createdAt: new Date(),
  },
  {
    id: 3,
    name: "Lois Lanne",
    username: "lois_lanne",
    isActive: true,
    createdAt: new Date(),
  }
];
