import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { MurmursService } from './murmurs.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('murmurs')
@UseGuards(AuthGuard('jwt')) 
export class MurmursController {
  constructor(private service: MurmursService) {}

  @Get()
  timeline(@Req() req, @Query('page') page = 1) {
    return this.service.timeline(req.user.id, +page);
  }

  @Post('me')
  create(@Req() req, @Body('text') text: string) {
    return this.service.create(req.user.id, text);
  }

  @Delete('me/:id')
  delete(@Req() req, @Param('id') id: number) {
    return this.service.delete(req.user.id, +id);
  }

  @Get(':id')
  get(@Param('id') id: number) {
    return this.service.getMurmur(+id);
  }
  @Post(':id/like')
async like(@Req() req, @Param('id') id: number) {
  return this.service.like(req.user.id, +id);
}

}
