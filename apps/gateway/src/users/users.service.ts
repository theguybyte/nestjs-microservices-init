import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  
  constructor(
    @Inject('USERS_SERVICE') private readonly client: ClientProxy // Injecting the microservice client
  ) {}

  findAll() {
    return this.client.send({ cmd: 'users.findAll' }, {});  // Return a observable RxJS
  }

  findOne(id: number) {
    return this.client.send({ cmd: 'users.findOne' }, { id });
  }

  create(dto: CreateUserDto) {
    return this.client.send({ cmd: 'users.create' }, dto);
  }
}


