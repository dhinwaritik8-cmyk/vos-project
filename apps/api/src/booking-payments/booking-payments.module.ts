import { Module } from '@nestjs/common';

import { PrismaModule } from '../prisma/prisma.module';

import { BookingPaymentsController } from './booking-payments.controller';
import { BookingPaymentsService } from './booking-payments.service';

@Module({
  imports: [
    PrismaModule,
  ],

  controllers: [
    BookingPaymentsController,
  ],

  providers: [
    BookingPaymentsService,
  ],

  exports: [
    BookingPaymentsService,
  ],
})
export class BookingPaymentsModule {}