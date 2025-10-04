import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { UsersService } from './users.service';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { CreateUserDto } from './dto/create-user.dto';

@Controller()
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  //Equivalent to @Get()
  @MessagePattern({ cmd: 'users.findAll' })
  findAll() {
    return this.usersService.findAll();
  }

  @MessagePattern({ cmd: 'users.findOne' })
  //@Payload is used to extract the data from the incoming message
  findOne(@Payload() data: { id: number }) {
    return this.usersService.findOne(Number(data?.id));
  }

  @MessagePattern({ cmd: 'users.create' })
  create(@Payload() data: { name: string }) {
    const dto = plainToInstance(CreateUserDto, data); // Transform plain object to class instance
    const errors = validateSync(dto, { whitelist: true, forbidNonWhitelisted: true }); // Validate the instance
    if (errors.length > 0) {
      return { statusCode: 400, message: 'Validation failed', errors };
    }
    return this.usersService.create(dto.name);
  }
}


