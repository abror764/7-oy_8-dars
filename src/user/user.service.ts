import { Injectable } from '@nestjs/common';
import { User } from './entities/user.entity';
import { v4 as uuid } from 'uuid';

@Injectable()
export class UserService {
  private users: User[] = [];

  async create(data: { email: string; password: string }) {
    const user: User = {
      id: uuid(),
      email: data.email,
      password: data.password,
    };

    this.users.push(user);
    return user;
  }

  async findByEmail(email: string) {
    return this.users.find((u) => u.email === email);
  }

  async findAll() {
    return this.users;
  }
}
