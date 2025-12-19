import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Follow } from '../entities/follow.entity';

@Injectable()
export class FollowsService {
  constructor(
    @InjectRepository(Follow)
    private followsRepo: Repository<Follow>,
  ) {}

  async follow(me: number, userId: number) {
   
    if (me === userId) return { message: "Cannot follow yourself" };

    const existing = await this.followsRepo.findOne({ 
      where: { followerId: me, followingId: userId } 
    });
    if (existing) return { message: "Already following" };

    return this.followsRepo.save({ followerId: me, followingId: userId });
  }

  async unfollow(me: number, userId: number) {
    return this.followsRepo.delete({ followerId: me, followingId: userId });
  }

  // Optional: list followers of a user
  async getFollowers(userId: number) {
    return this.followsRepo.find({ where: { followingId: userId } });
  }

  // Optional: list users this user is following
  async getFollowings(userId: number) {
    return this.followsRepo.find({ where: { followerId: userId } });
  }
}
