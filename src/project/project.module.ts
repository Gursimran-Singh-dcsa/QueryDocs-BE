import { Module } from '@nestjs/common';
import { ProjectService } from './project.service';
import { ProjectController } from './project.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Project } from './entities/project.entity';
import { ProjectUser } from '../project_users/entities/project_user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Project, ProjectUser])],
  controllers: [ProjectController],
  providers: [ProjectService],
})
export class ProjectModule {}
