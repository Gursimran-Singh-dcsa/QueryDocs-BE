import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { ProjectUsersService } from './project_users.service';
import { CreateProjectUserDto } from './dto/create-project_user.dto';
import { UpdateProjectUserDto } from './dto/update-project_user.dto';

@ApiTags('Project Users')
@Controller('project-users')
export class ProjectUsersController {
  constructor(private readonly projectUsersService: ProjectUsersService) {}

  @Post()
  @ApiOperation({ summary: 'Assign a user to a project' })
  @ApiResponse({
    status: 201,
    description: 'User assigned to project successfully',
  })
  create(@Body() createProjectUserDto: CreateProjectUserDto) {
    return this.projectUsersService.create(createProjectUserDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all project user assignments' })
  @ApiResponse({
    status: 200,
    description: 'List of all project user assignments',
  })
  findAll() {
    return this.projectUsersService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a project user assignment by ID' })
  @ApiParam({ name: 'id', description: 'Project User ID' })
  @ApiResponse({ status: 200, description: 'Project user assignment found' })
  @ApiResponse({
    status: 404,
    description: 'Project user assignment not found',
  })
  findOne(@Param('id') id: string) {
    return this.projectUsersService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a project user assignment' })
  @ApiParam({ name: 'id', description: 'Project User ID' })
  @ApiResponse({
    status: 200,
    description: 'Project user assignment updated successfully',
  })
  update(
    @Param('id') id: string,
    @Body() updateProjectUserDto: UpdateProjectUserDto,
  ) {
    return this.projectUsersService.update(+id, updateProjectUserDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remove a user from a project' })
  @ApiParam({ name: 'id', description: 'Project User ID' })
  @ApiResponse({
    status: 200,
    description: 'User removed from project successfully',
  })
  remove(@Param('id') id: string) {
    return this.projectUsersService.remove(+id);
  }
}
