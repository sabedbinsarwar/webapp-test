import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Like } from '../entities/like.entity';
import { Murmur } from '../entities/murmur.entity';

@Injectable()
export class LikesService {
  constructor(
    @InjectRepository(Like) private likesRepo: Repository<Like>,
    @InjectRepository(Murmur) private murmursRepo: Repository<Murmur>,
  ) {}

  async like(userId: number, murmurId: number) {

    const existing = await this.likesRepo.findOne({
      where: { userId, murmurId },
    });
    if (existing) return { message: 'Already liked' };

    const like = await this.likesRepo.save({ userId, murmurId });

    
    const murmur = await this.murmursRepo.findOne({ where: { id: murmurId } });
    if (murmur) {
      murmur.likes = murmur.likes || [];
      murmur.likes.push(like);
      await this.murmursRepo.save(murmur);
    }

    return like;
  }

  async unlike(userId: number, murmurId: number) {
    return this.likesRepo.delete({ userId, murmurId });
  }

  async getLikesForMurmur(murmurId: number) {
    return this.likesRepo.find({ where: { murmurId } });
  }
}
