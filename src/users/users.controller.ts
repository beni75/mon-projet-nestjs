import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { User } from 'types/usersTypes';

@Controller('users')
export class UsersController {
  @Get()
  @HttpCode(200)
  findAll(): User[] {
    return [];
  }

  @Get(':id')
  @HttpCode(200)
  findOne(@Param('id') id: string): User | undefined {
    console.log('log', id);
    return { id };
  }

  @Post()
  @HttpCode(201)
  createUser(@Body() user: Partial<User>) {
    return user;
  }

  @Put(':id')
  @HttpCode(200)
  updateUser(@Param('id') id: string, @Body() user: Partial<User>) {
    return { id, ...user };
  }

  @Delete(':id')
  @HttpCode(204)
  deleteUser(@Param('id') id: string) {
    return { id };
  }
}
