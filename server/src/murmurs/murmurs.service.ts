import { Injectable, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Murmur } from '../entities/murmur.entity';
import { User } from '../entities/user.entity';
import { Follow } from '../entities/follow.entity';
import { Like } from '../entities/like.entity';

@Injectable()
export class MurmursService {
  constructor(
    @InjectRepository(Murmur) private murmurs: Repository<Murmur>,
    @InjectRepository(User) private users: Repository<User>,
    @InjectRepository(Follow) private follows: Repository<Follow>,
    @InjectRepository(Like) private likes: Repository<Like>,
  ) {}

  
  async timeline(userId: number, page = 1) {
    const followed = await this.follows.find({ where: { followerId: userId } });
    const followedIds = followed.map(f => f.followingId);

    const murmurs = await this.murmurs.find({
      where: followedIds.length ? { user: { id: In(followedIds) } } : {},
      relations: ['user'],
      order: { createdAt: 'DESC' },
      take: 10,
      skip: (page - 1) * 10,
    });

    return Promise.all(
      murmurs.map(async m => {
        const likeCount = await this.likes.count({ where: { murmurId: m.id } });
        return { ...m, likeCount };
      }),
    );
  }

  async create(userId: number, text: string) {
  const user = await this.users.findOne({ where: { id: userId } });
  if (!user) throw new ForbiddenException('User not found');

  return this.murmurs.save({ content: text, user });
}


  async delete(userId: number, id: number) {
    const murmur = await this.murmurs.findOne({ where: { id }, relations: ['user'] });
    if (!murmur) throw new ForbiddenException('Murmur not found');
    if (murmur.user.id !== userId) throw new ForbiddenException('Not allowed');

    return this.murmurs.remove(murmur);
  }

  async getMurmur(id: number) {
    const murmur = await this.murmurs.findOne({ where: { id }, relations: ['user'] });
    if (!murmur) throw new ForbiddenException('Murmur not found');

    const likeCount = await this.likes.count({ where: { murmurId: murmur.id } });
    return { ...murmur, likeCount };
  }
  async like(userId: number, murmurId: number) {
  const existing = await this.likes.findOne({ where: { userId, murmurId } });
  if (existing) return { message: 'Already liked' };

  await this.likes.save({ userId, murmurId });
  return { message: 'Liked' };
}

}
