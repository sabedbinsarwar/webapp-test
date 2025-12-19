import { Controller, Post, Delete, Param, Req, Get } from '@nestjs/common';
import { LikesService } from './likes.service';

@Controller('murmurs/:id/like')
export class LikesController {
  constructor(private service: LikesService) {}


  @Post()
  async like(@Req() req, @Param('id') id: number) {
    const userId = req.user?.id || 1;
    return this.service.like(userId, +id);
  }

  @Delete()
  async unlike(@Req() req, @Param('id') id: number) {
    const userId = req.user?.id || 1;
    return this.service.unlike(userId, +id);
  }

  @Get()
  async getLikes(@Param('id') id: number) {
    const likes = await this.service.getLikesForMurmur(+id);
    return { count: likes.length };
  }
}
