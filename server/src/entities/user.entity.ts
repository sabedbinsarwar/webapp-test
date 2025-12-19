import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Murmur } from './murmur.entity';
import { Follow } from './follow.entity';
import { Like } from './like.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column()
  name: string;

  @Column()
  password: string;

  @OneToMany(() => Murmur, murmur => murmur.user)
  murmurs: Murmur[];

  @OneToMany(() => Follow, follow => follow.follower)
  followings: Follow[];


  @OneToMany(() => Follow, follow => follow.following)
  followers: Follow[];

  @OneToMany(() => Like, like => like.user)
  likes: Like[];
}
