import { PartialType } from '@nestjs/mapped-types';
import { CreateBookingPaymentDto } from './create-booking-payment.dto';

export class UpdateBookingPaymentDto extends PartialType(
  CreateBookingPaymentDto,
) {}