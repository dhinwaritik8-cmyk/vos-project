import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { RefreshTokenService } from '../refresh-token/refresh-token.service';
import { UsersService } from '../users/users.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly refreshTokenService: RefreshTokenService,
  ) {}

  async register(dto: RegisterDto) {
    const existingUser = await this.usersService.findByEmail(dto.email);

    if (existingUser) {
      throw new ConflictException('Email already exists');
    }

    const password = await bcrypt.hash(dto.password, 10);

   

const user = await this.usersService.create({
  ...dto,
  password,
  role: 'CUSTOMER',
});

    const { password: _, ...safeUser } = user;

    return {
      message: 'User registered successfully',
      user: safeUser,
    };
  }

  async login(dto: LoginDto) {
    const user = await this.usersService.findByEmail(dto.email);

    if (!user) {
      throw new UnauthorizedException(
        'Invalid email or password',
      );
    }

    const isPasswordValid = await bcrypt.compare(
      dto.password,
      user.password,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException(
        'Invalid email or password',
      );
    }

    if (user.status !== 'ACTIVE') {
      throw new UnauthorizedException(
        'Account is blocked or inactive',
      );
    }

   const payload = {
  sub: user.id,
  email: user.email,
  role: user.role,
  organizationId: user.organizationId,
  branchId: user.branchId,
  permissions: user.permissions?.map((p) => p.name) || [],
};

    const accessToken =
      await this.jwtService.signAsync(payload);

    const refreshToken =
      await this.jwtService.signAsync(payload, {
        secret: process.env.REFRESH_SECRET!,
        expiresIn: '7d',
      });

    await this.refreshTokenService.deleteAll(user.id);

    await this.refreshTokenService.create(
      user.id,
      refreshToken,
      new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    );

    const { password: __, ...safeUser } = user;

    return {
      message: 'Login successful',
      accessToken,
      refreshToken,
      user: safeUser,
    };
  }

  async refresh(token: string) {
    console.log('\n========== REFRESH ==========');
    console.log('Incoming Token:', token);

    try {
      const savedToken =
        await this.refreshTokenService.findByToken(
          token,
        );

      console.log('Saved Token:', savedToken);

      if (!savedToken) {
        console.log(
          '❌ Refresh token not found in database',
        );
        throw new UnauthorizedException(
          'Refresh token not found',
        );
      }

      const payload =
        await this.jwtService.verifyAsync(token, {
          secret: process.env.REFRESH_SECRET!,
        });

      console.log('JWT Payload:', payload);

      await this.refreshTokenService.delete(
        savedToken.id,
      );

     const newPayload = {
  sub: payload.sub,
  email: payload.email,
  role: payload.role,
  branchId: payload.branchId,
  permissions: payload.permissions || [],
};

      const accessToken =
        await this.jwtService.signAsync(newPayload);

      const refreshToken =
        await this.jwtService.signAsync(
          newPayload,
          {
            secret: process.env.REFRESH_SECRET!,
            expiresIn: '7d',
          },
        );

      await this.refreshTokenService.create(
        payload.sub,
        refreshToken,
        new Date(
          Date.now() +
            7 * 24 * 60 * 60 * 1000,
        ),
      );

      console.log(
        '✅ Refresh completed successfully',
      );

      return {
        accessToken,
        refreshToken,
      };
    } catch (err) {
      console.error(
        '❌ REFRESH FAILED',
      );
      console.error(err);
      throw err;
    }
  }

  async logout(refreshToken: string) {
    const token =
      await this.refreshTokenService.findByToken(
        refreshToken,
      );

    if (!token) {
      throw new UnauthorizedException(
        'Invalid refresh token',
      );
    }

    await this.refreshTokenService.delete(token.id);

    return {
      message: 'Logged out successfully',
    };
  }
}
