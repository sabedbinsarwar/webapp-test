import { Controller, Post, Delete, Param, Req, Get } from '@nestjs/common';
import { FollowsService } from './follows.service';


@Controller('users/:id/follow')
export class FollowsController {
  constructor(private service: FollowsService) {}

  // Follow a user
  @Post()
  follow(@Req() req, @Param('id') id: number) {
    const me = req.user?.id || 1; 
    return this.service.follow(me, +id);
  }

  // Unfollow a user
  @Delete()
  unfollow(@Req() req, @Param('id') id: number) {
    const me = req.user?.id || 1;
    return this.service.unfollow(me, +id);
  }

  // List followers
  @Get('/followers')
  getFollowers(@Param('id') id: number) {
    return this.service.getFollowers(+id);
  }

  // List followings
  @Get('/followings')
  getFollowings(@Param('id') id: number) {
    return this.service.getFollowings(+id);
  }
}
