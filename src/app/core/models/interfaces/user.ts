export interface User {
  id: number;
  username: string;
  name: string;
  password: string;
  isActive: boolean;
  createdAt: Date;
}

export type UserDto = Omit<User, 'password'>;
