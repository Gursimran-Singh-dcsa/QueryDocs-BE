import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateProjectUserDto } from './dto/create-project_user.dto';
import { UpdateProjectUserDto } from './dto/update-project_user.dto';
import { ProjectUser, ProjectRole } from './entities/project_user.entity';

@Injectable()
export class ProjectUsersService {
  constructor(
    @InjectRepository(ProjectUser)
    private readonly projectUserRepository: Repository<ProjectUser>,
  ) {}

  async create(
    createProjectUserDto: CreateProjectUserDto,
  ): Promise<ProjectUser> {
    const projectUser = this.projectUserRepository.create({
      user: { id: createProjectUserDto.userId },
      project: { id: createProjectUserDto.projectId },
      projectRole:
        (createProjectUserDto.projectRole as ProjectRole) || ProjectRole.USER,
    });
    return this.projectUserRepository.save(projectUser);
  }

  async findAll(): Promise<ProjectUser[]> {
    return this.projectUserRepository.find({
      relations: { user: true, project: true },
    });
  }

  async findOne(id: number): Promise<ProjectUser> {
    const projectUser = await this.projectUserRepository.findOne({
      where: { id },
      relations: { user: true, project: true },
    });
    if (!projectUser) {
      throw new NotFoundException(`ProjectUser with ID ${id} not found`);
    }
    return projectUser;
  }

  async update(
    id: number,
    updateProjectUserDto: UpdateProjectUserDto,
  ): Promise<ProjectUser> {
    const projectUser = await this.findOne(id);
    Object.assign(projectUser, updateProjectUserDto);
    return this.projectUserRepository.save(projectUser);
  }

  async remove(id: number): Promise<{ message: string }> {
    const projectUser = await this.findOne(id);
    await this.projectUserRepository.remove(projectUser);
    return { message: `ProjectUser with ID ${id} has been deleted` };
  }

  async findAllByUserId(userId: number): Promise<ProjectUser[]> {
    return this.projectUserRepository.find({
      where: { user: { id: userId } },
      relations: { user: true, project: true },
    });
  }
}
