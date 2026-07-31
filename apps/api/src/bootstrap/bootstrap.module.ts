import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';

import { BootstrapController } from './bootstrap.controller';
import { BootstrapService } from './bootstrap.service';

import { RefreshTokenModule } from '../refresh-token/refresh-token.module';

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: {
        expiresIn: '1d',
      },
    }),
    RefreshTokenModule,
  ],
  controllers: [BootstrapController],
  providers: [BootstrapService],
})
export class BootstrapModule {}