import {
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Body,
  UseGuards,
} from '@nestjs/common';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../auth/guards/permissions.guard';
import { Permissions } from '../auth/decorators/permissions.decorator';

import { BookingService } from './booking.service';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@Controller('booking')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class BookingController {
  constructor(
    private readonly bookingService: BookingService,
  ) {}

  @Get()
  @Permissions('bookings.view')
  findAll(
    @CurrentUser() user:any,
  ) {
    return this.bookingService.findAll(user);
  }

  @Get(':id')
  @Permissions('bookings.view')
  findOne(
    @Param('id') id: string,
    @CurrentUser() user:any,
  ) {
    return this.bookingService.findOne(id,user);
  }

  @Patch(':id')
  @Permissions('bookings.update')
  update(
    @Param('id') id: string,
    @Body() updateBookingDto: UpdateBookingDto,
  ) {
    return this.bookingService.update(
      id,
      updateBookingDto,
    );
  }
@Get("project/:projectId")
findByProject(
  @Param("projectId") projectId: string,
) {
  return this.bookingService.findByProject(projectId);
}
  @Delete(':id')
  @Permissions('bookings.delete')
  remove(
    @Param('id') id: string,
  ) {
    return this.bookingService.remove(id);
  }
}