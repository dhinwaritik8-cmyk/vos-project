import {
  IsDateString,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

import { PaymentMode } from '@prisma/client';

export class CreateBookingPaymentDto {
  @IsString()
  bookingId: string;

  @IsNumber()
  @Min(1)
  amount: number;

  @IsOptional()
  @IsDateString()
  paymentDate?: string;

  @IsEnum(PaymentMode)
  paymentMode: PaymentMode;

  @IsOptional()
  @IsString()
  transactionId?: string;

  @IsOptional()
  @IsString()
  receiptNumber?: string;

  @IsOptional()
  @IsString()
  notes?: string;
}