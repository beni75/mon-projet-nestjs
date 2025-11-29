import { Injectable } from '@nestjs/common';
import { User } from 'types/usersTypes';

@Injectable()
export class UsersService {
  private users: User[] = [
    {
      id: '1',
      name: 'ben',
      email: 'ben@gmail.fr',
      role: 'ADMIN',
    },
    {
      id: '2',
      name: 'ben',
      email: 'ben@gmail.fr',
      role: 'ADMIN',
    },
  ];

  findAll(): string {
    return 'findall';
  }

  findOne(id: string): string {
    return ` Find ${id}`;
  }

  update(id: string): string {
    return ` Update ${id}`;
  }

  delete(id: string): string {
    return ` Delete ${id}`;
  }
}
