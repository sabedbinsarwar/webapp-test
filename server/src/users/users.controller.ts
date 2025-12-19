import { Controller, Get, Param } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private service: UsersService) {}

  @Get(':id')
  async getUser(@Param('id') id: number) {
    return this.service.userWithCounts(+id);
  }
}
