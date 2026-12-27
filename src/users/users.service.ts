import { Injectable } from '@nestjs/common';
import { hashSync } from 'bcryptjs';

export interface User{
    id: number;
  name: string;
  email: string;
  password: string;
  role: 'USER' | 'AGENT' | 'ADMIN';
}

@Injectable()
export class UsersService {
    private users:User[] =[
    { id: 1, name: 'Rahim', email: 'user@test.com', password: hashSync('123456', 10), role: 'USER' },
    { id: 2, name: 'Karim', email: 'agent@test.com', password: hashSync('123456', 10), role: 'AGENT' },
    { id: 3, name: 'Salma', email: 'admin@test.com', password: hashSync('123456', 10), role: 'ADMIN' },
    ];
    private nextId = 4;


    findByEmail(email: string): User | undefined {
    return this.users.find((user) => user.email === email);
    }



    create(data: { name: string; email: string; password: string }): User {
    const newUser: User = {
    id: this.nextId++,
    name: data.name,
    email: data.email,
    password: data.password,
    role: 'USER',
  };

  this.users.push(newUser);
  return newUser;
}
}
