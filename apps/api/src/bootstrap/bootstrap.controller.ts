import { Body, Controller, Post } from '@nestjs/common';

import { BootstrapService } from './bootstrap.service';
import { BootstrapDto } from './dto/bootstrap.dto';

import { Public } from '../auth/decorators/public.decorator';

@Controller('bootstrap')
export class BootstrapController {
  constructor(
    private readonly bootstrapService: BootstrapService,
  ) {}

  @Public()
  @Post()
  async bootstrap(
    @Body() dto: BootstrapDto,
  ) {
    return this.bootstrapService.initialize(dto);
  }
}