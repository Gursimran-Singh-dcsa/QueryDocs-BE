import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { UserService } from '../user/user.service';
import { ProjectUsersService } from '../project_users/project_users.service';
import { LoginDto, LoginResponseDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly projectUsersService: ProjectUsersService,
  ) {}

  private async validatePassword(
    password: string,
    hashedPassword: string,
  ): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword);
  }

  async login(loginDto: LoginDto): Promise<LoginResponseDto> {
    const { email, password } = loginDto;

    // Find user by email
    const user = await this.userService.findByEmail(email);
    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    // Validate password
    const isPasswordValid = await this.validatePassword(
      password,
      user.password,
    );
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    // Determine user role: Super Admin or Project Role
    let userRole = 'USER';
    if (user.isSuperAdmin) {
      userRole = 'SUPER_ADMIN';
    } else {
      // Get first project_user assignment to determine role
      const projectUsers = await this.projectUsersService.findAllByUserId(
        user.id,
      );
      if (projectUsers.length > 0) {
        userRole = projectUsers[0].projectRole;
      }
    }

    // Generate JWT token
    const payload = {
      sub: user.id,
      email: user.email,
      isSuperAdmin: user.isSuperAdmin,
      role: userRole,
    };

    const accessToken = this.jwtService.sign(payload, {
      expiresIn: this.configService.get('JWT_EXPIRES_IN') || '24h',
      secret: this.configService.get('JWT_SECRET'),
    });

    return {
      accessToken,
      userId: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      role: userRole,
    };
  }
}
