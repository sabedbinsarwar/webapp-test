import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MurmursController } from './murmurs.controller';
import { MurmursService } from './murmurs.service';
import { Murmur } from '../entities/murmur.entity';
import { User } from '../entities/user.entity';
import { Follow } from '../entities/follow.entity';
import { Like } from '../entities/like.entity';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Murmur, User, Follow, Like]),
    AuthModule, 
  ],
  controllers: [MurmursController],
  providers: [MurmursService],
})
export class MurmursModule {}
