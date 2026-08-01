import { Public } from '../auth/decorators/public.decorator';

import {
  Body,
  Controller,
  Get,
  Param,
  Put,
  UseGuards,
} from '@nestjs/common';

import { SettingsService } from './settings.service';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateSettingsDto } from './dto/update-settings.dto';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@Controller('settings')
export class SettingsController {
  constructor(
    private readonly settingsService: SettingsService,
    private readonly prisma: PrismaService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  async getSettings(
    @CurrentUser() user: any,
  ) {
    return this.settingsService.getSettings();
  }

  @UseGuards(JwtAuthGuard)
  @Put()
  async updateSettings(
    @CurrentUser() user: any,
    @Body() dto: UpdateSettingsDto,
  ) {
    return this.settingsService.updateSettings(
      dto,
    );
  }

 @Public()
@Get('public')
async getPublicSettings() {
  return this.settingsService.getPublicSettings();
}
@Public()
@Get('home')
async getHome() {
  return {
    ok: true,
    hero: {
      title: "Test",
    },
    stats: [],
    about: {},
    services: [],
    whyChooseUs: [],
    testimonials: [],
    faqs: [],
  };
}
}
}