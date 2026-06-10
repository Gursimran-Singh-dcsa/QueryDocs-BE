import { ApiProperty } from '@nestjs/swagger';

export class CreateProjectDto {
  @ApiProperty({ example: 'Project Alpha', description: 'Name of the project' })
  name: string;

  @ApiProperty({ example: 1000, description: 'Token balance', required: false })
  tokenBalance?: number;

  @ApiProperty({
    example: true,
    description: 'Allow document queries',
    required: false,
  })
  allowDocQuery?: boolean;
}
