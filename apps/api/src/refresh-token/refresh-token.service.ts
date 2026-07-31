import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RefreshTokenService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async create(
    userId: string,
    token: string,
    expiresAt: Date,
  ) {
    return this.prisma.refreshToken.create({
      data: {
        userId,
        token,
        expiresAt,
      },
    });
  }

  async findByUser(userId: string) {
    return this.prisma.refreshToken.findFirst({
      where: {
        userId,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findByToken(token: string) {
    return this.prisma.refreshToken.findFirst({
      where: {
        token,
      },
    });
  }

  async delete(id: string) {
    return this.prisma.refreshToken.delete({
      where: {
        id,
      },
    });
  }

  async deleteAll(userId: string) {
    return this.prisma.refreshToken.deleteMany({
      where: {
        userId,
      },
    });
  }
}