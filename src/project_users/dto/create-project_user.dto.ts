import { ApiProperty } from '@nestjs/swagger';

export class CreateProjectUserDto {
  @ApiProperty({ example: 1, description: 'User ID' })
  userId: number;

  @ApiProperty({ example: 1, description: 'Project ID' })
  projectId: number;

  @ApiProperty({
    example: 'ADMIN',
    description: 'Project role (ADMIN, SUPER_USER, USER)',
    required: false,
  })
  projectRole?: string;
}
