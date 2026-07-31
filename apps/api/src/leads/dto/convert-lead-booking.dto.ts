import {
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class ConvertLeadBookingDto {
  @IsString()
  userId: string;

  @IsString()
  projectId: string;

  @IsString()
  plotId: string;

  @IsOptional()
  @IsNumber()
  bookingAmount?: number;
}