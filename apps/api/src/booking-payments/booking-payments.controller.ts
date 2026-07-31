import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

import { BookingPaymentsService } from './booking-payments.service';
import { CreateBookingPaymentDto } from './dto/create-booking-payment.dto';
import { UpdateBookingPaymentDto } from './dto/update-booking-payment.dto';

@Controller('booking-payments')
@UseGuards(JwtAuthGuard)
export class BookingPaymentsController {
  constructor(
    private readonly bookingPaymentsService: BookingPaymentsService,
  ) {}

  @Post()
  create(
    @Body() createBookingPaymentDto: CreateBookingPaymentDto,
  ) {
    return this.bookingPaymentsService.create(
      createBookingPaymentDto,
    );
  }

  @Get()
  findAll() {
    return this.bookingPaymentsService.findAll();
  }

  @Get(':id')
  findOne(
    @Param('id') id: string,
  ) {
    return this.bookingPaymentsService.findOne(id);
  }

  @Get('booking/:bookingId')
  getBookingPayments(
    @Param('bookingId') bookingId: string,
  ) {
    return this.bookingPaymentsService.getBookingPayments(
      bookingId,
    );
  }

  @Get('booking/:bookingId/summary')
  getBookingSummary(
    @Param('bookingId') bookingId: string,
  ) {
    return this.bookingPaymentsService.getBookingSummary(
      bookingId,
    );
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateBookingPaymentDto: UpdateBookingPaymentDto,
  ) {
    return this.bookingPaymentsService.update(
      id,
      updateBookingPaymentDto,
    );
  }

  @Delete(':id')
  remove(
    @Param('id') id: string,
  ) {
    return this.bookingPaymentsService.remove(id);
  }
}