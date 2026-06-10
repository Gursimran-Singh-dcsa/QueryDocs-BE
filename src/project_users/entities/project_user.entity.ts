import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

import { User } from '../../user/entities/user.entity';
import { Project } from '../../project/entities/project.entity';

export enum ProjectRole {
  ADMIN = 'ADMIN',
  SUPER_USER = 'SUPER_USER',
  USER = 'USER',
}

@Entity('project_users')
export class ProjectUser {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => Project)
  @JoinColumn({ name: 'project_id' })
  project: Project;

  @Column({
    type: 'enum',
    enum: ProjectRole,
    default: ProjectRole.USER,
  })
  projectRole: ProjectRole;

  @CreateDateColumn()
  createdAt: Date;
}