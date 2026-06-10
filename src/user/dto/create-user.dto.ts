import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ example: 'John', description: 'First name of the user' })
  firstName: string;

  @ApiProperty({ example: 'Doe', description: 'Last name of the user' })
  lastName: string;

  @ApiProperty({ example: 'EMP001', description: 'Employee ID' })
  empId: string;

  @ApiProperty({
    example: 'john.doe@example.com',
    description: 'Email address',
  })
  email: string;

  @ApiProperty({ example: '+1234567890', description: 'Mobile number' })
  mobile: string;

  @ApiProperty({ example: 'password123', description: 'Password for the user' })
  password: string;

  @ApiProperty({ example: 1, description: 'Role ID', required: false })
  roleId?: number;

  @ApiProperty({
    example: 1,
    description: 'Project ID to assign user to',
    required: false,
  })
  projectId?: number;

  @ApiProperty({
    example: 'ADMIN',
    description: 'Project role (ADMIN, SUPER_USER, USER)',
    required: false,
  })
  projectRole?: string;
}
