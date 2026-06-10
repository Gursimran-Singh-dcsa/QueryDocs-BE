import { Module } from '@nestjs/common';
import { ProjectUsersService } from './project_users.service';
import { ProjectUsersController } from './project_users.controller';
import { ProjectUser } from './entities/project_user.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([ProjectUser])],
  controllers: [ProjectUsersController],
  providers: [ProjectUsersService],
  exports: [ProjectUsersService],
})
export class ProjectUsersModule {}
