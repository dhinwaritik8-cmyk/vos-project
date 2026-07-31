import {
  Body,
  Controller,
  Get,
  Patch,
  UseGuards,
} from '@nestjs/common';

import { CustomerService } from './customer.service';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { UpdateProfileDto } from './dto/update-profile.dto';


@Controller('customer')
@UseGuards(JwtAuthGuard)
export class CustomerController {

  constructor(
    private readonly customerService: CustomerService,
  ) {}



  @Get('profile')
  profile(
    @CurrentUser() user: any,
  ) {

    return this.customerService.profile(
      user.id,
    );

  }



  @Patch('profile')
updateProfile(
  @CurrentUser() user: any,
  @Body() body: UpdateProfileDto,
) {

  return this.customerService.updateProfile(
    user.id,
    body,
  );

}



  @Get('dashboard')
  dashboard(
    @CurrentUser() user: any,
  ) {

    return this.customerService.dashboard(
      user.id,
    );

  }

}