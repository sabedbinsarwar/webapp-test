import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, CreateDateColumn } from 'typeorm';
import { User } from './user.entity';
import { Like } from './like.entity';

@Entity('murmurs')
export class Murmur {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 280 })
  content: string;

  @ManyToOne(() => User, user => user.murmurs, { onDelete: 'CASCADE' })
  user: User;

  @OneToMany(() => Like, like => like.murmur)
  likes: Like[];

  @CreateDateColumn()
  createdAt: Date;
}
