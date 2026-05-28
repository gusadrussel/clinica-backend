import {
  Controller,
  Get,
  Param,
  Patch,
  Delete,
} from '@nestjs/common';

import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Patch(':id/approve')
  approve(@Param('id') id: string) {
    return this.usersService.approveUser(Number(id));
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usersService.removeUser(Number(id));
  }
}