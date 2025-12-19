import { Entity, PrimaryColumn, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from './user.entity';
import { Murmur } from './murmur.entity';

@Entity('likes')
export class Like {
  @PrimaryColumn()
  userId: number;

  @PrimaryColumn()
  murmurId: number;

  @CreateDateColumn()
  createdAt: Date;

  @ManyToOne(() => User, user => user.likes, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @ManyToOne(() => Murmur, murmur => murmur.likes, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'murmurId' })
  murmur: Murmur;
}
