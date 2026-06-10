import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UpdatePasswordDto } from './dto/update-password.dto';
import { User } from './entities/user.entity';
import { ProjectUsersService } from '../project_users/project_users.service';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly projectUsersService: ProjectUsersService,
    private readonly configService: ConfigService,
  ) {}

  private async hashPassword(password: string): Promise<string> {
    const saltRounds = 10;
    return bcrypt.hash(password, saltRounds);
  }

  async create(createUserDto: CreateUserDto): Promise<User> {
    const { projectId, projectRole, password, ...userPayload } = createUserDto;

    // Hash the password before saving
    const hashedPassword = await this.hashPassword(password);

    const user = this.userRepository.create({
      ...userPayload,
      password: hashedPassword,
    });
    const savedUser = await this.userRepository.save(user);

    // Create project_user entry if projectId is provided
    if (projectId) {
      await this.projectUsersService.create({
        userId: savedUser.id,
        projectId,
        projectRole: projectRole || 'USER',
      });
    }

    return savedUser;
  }

  async findAll(): Promise<User[]> {
    return this.userRepository.find();
  }

  async findOne(id: number): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { id },
    });
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  async update(id: number, updateUserDto: UpdateUserDto): Promise<User> {
    const user = await this.findOne(id);

    // Hash password if it's being updated
    if (updateUserDto.password) {
      updateUserDto.password = await this.hashPassword(updateUserDto.password);
    }

    Object.assign(user, updateUserDto);
    return this.userRepository.save(user);
  }

  async remove(id: number): Promise<{ message: string }> {
    const user = await this.findOne(id);

    // Delete all project_user entries associated with this user
    const projectUsers = await this.projectUsersService.findAllByUserId(id);
    for (const projectUser of projectUsers) {
      await this.projectUsersService.remove(projectUser.id);
    }

    await this.userRepository.remove(user);
    return { message: `User with ID ${id} has been deleted` };
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOne({
      where: { email },
    });
  }

  async updatePassword(
    userId: number,
    updatePasswordDto: UpdatePasswordDto,
  ): Promise<{ message: string }> {
    const { oldPassword, newPassword, confirmPassword } = updatePasswordDto;

    // Validate passwords match
    if (newPassword !== confirmPassword) {
      throw new BadRequestException(
        'New password and confirm password do not match',
      );
    }

    // Validate new password is different from old password
    if (oldPassword === newPassword) {
      throw new BadRequestException(
        'New password must be different from old password',
      );
    }

    // Find user
    const user = await this.findOne(userId);

    // Verify old password
    const isPasswordValid = await bcrypt.compare(oldPassword, user.password);
    if (!isPasswordValid) {
      throw new BadRequestException('Old password is incorrect');
    }

    // Hash new password and update
    const hashedPassword = await this.hashPassword(newPassword);
    user.password = hashedPassword;
    await this.userRepository.save(user);

    return { message: 'Password updated successfully' };
  }

  async seedSuperAdmin() {
    const email = this.configService.get<string>('SUPER_ADMIN_EMAIL');

    const existing = await this.userRepository.findOne({
      where: {
        email,
      },
    });

    if (existing) {
      return;
    }

    await this.userRepository.save({
      firstName: this.configService.get('SUPER_ADMIN_FIRST_NAME'),
      lastName: this.configService.get('SUPER_ADMIN_LAST_NAME'),
      empId: this.configService.get('SUPER_ADMIN_EMP_ID'),
      mobile: this.configService.get('SUPER_ADMIN_MOBILE'),
      email,
      password: await this.hashPassword(
        this.configService.get('SUPER_ADMIN_PASSWORD') ?? 'admin@123',
      ),
      isSuperAdmin: true,
    });
  }
}
