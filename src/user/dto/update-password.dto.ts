import { ApiProperty } from '@nestjs/swagger';

export class UpdatePasswordDto {
  @ApiProperty({
    example: 'oldPassword123',
    description: 'Current password for verification',
  })
  oldPassword: string;

  @ApiProperty({
    example: 'newPassword456',
    description: 'New password to set',
  })
  newPassword: string;

  @ApiProperty({
    example: 'newPassword456',
    description: 'Confirm new password (must match newPassword)',
  })
  confirmPassword: string;
}
