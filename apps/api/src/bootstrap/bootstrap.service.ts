import {
  BadRequestException,
  Injectable,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { BootstrapDto } from './dto/bootstrap.dto';

import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { RefreshTokenService } from '../refresh-token/refresh-token.service';

@Injectable()
export class BootstrapService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly refreshTokenService: RefreshTokenService,
  ) {}

  async initialize(dto: BootstrapDto) {
    const existingUser =
      await this.prisma.user.count();

    if (existingUser > 0) {
      throw new BadRequestException(
        'System already initialized.',
      );
    }

    const existingCode =
      await this.prisma.organization.findUnique({
        where: {
          code: dto.companyCode,
        },
      });

    if (existingCode) {
      throw new BadRequestException(
        'Company code already exists.',
      );
    }

    const password = await bcrypt.hash(
      dto.password,
      10,
    );

    const result =
      await this.prisma.$transaction(async (tx) => {
        const organization =
          await tx.organization.create({
            data: {
              name: dto.companyName,
              code: dto.companyCode,
            },
          });

        await tx.setting.create({
          data: {
            organizationId: organization.id,
            companyName: dto.companyName,
          },
        });

        const branch =
          await tx.branch.create({
            data: {
              name: dto.branchName,
              code: dto.branchCode,
              organizationId: organization.id,
            },
          });

        const permissions =
          await tx.permission.findMany();

        const user =
          await tx.user.create({
            data: {
              firstName: dto.firstName,
              lastName: dto.lastName,

              email: dto.email,
              password,

              role: 'SUPER_ADMIN',

              organizationId:
                organization.id,

              branchId: branch.id,

              permissions: {
                connect: permissions.map(
                  (p) => ({
                    id: p.id,
                  }),
                ),
              },
            },
            include: {
              permissions: true,
            },
          });

        return {
          organization,
          branch,
          user,
        };
      });

    const payload = {
      sub: result.user.id,
      email: result.user.email,
      role: result.user.role,
      organizationId:
        result.user.organizationId,
      branchId:
        result.user.branchId,
      permissions:
        result.user.permissions.map(
          (p) => p.name,
        ),
    };

    const accessToken =
      await this.jwtService.signAsync(
        payload,
      );

    const refreshToken =
      await this.jwtService.signAsync(
        payload,
        {
          secret:
            process.env.REFRESH_SECRET!,
          expiresIn: '7d',
        },
      );

    await this.refreshTokenService.create(
      result.user.id,
      refreshToken,
      new Date(
        Date.now() +
          7 * 24 * 60 * 60 * 1000,
      ),
    );

    const {
      password: _,
      ...safeUser
    } = result.user;

    return {
      message:
        'VOS initialized successfully.',
      accessToken,
      refreshToken,
      user: safeUser,
    };
  }
}