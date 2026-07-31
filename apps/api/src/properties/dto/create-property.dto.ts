import {
  IsArray,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';
import {
  PropertyType,
} from '@prisma/client';




export class CreatePropertyDto {


  @IsString()
  title: string;


  @IsString()
  description: string;


  @IsNumber()
  price: number;


  @IsString()
  location: string;



  @IsEnum(PropertyType)
  type: PropertyType;



  @IsOptional()
  @IsString()
  category?: string;



  @IsOptional()
  @IsString()
  subType?: string;



  @IsOptional()
  @IsNumber()
  bedrooms?: number;



  @IsOptional()
  @IsNumber()
  bathrooms?: number;



  @IsOptional()
  @IsNumber()
  area?: number;



  @IsOptional()
  @IsNumber()
  floors?: number;



  @IsOptional()
  @IsNumber()
  floorNumber?: number;



  @IsOptional()
  @IsString()
  facing?: string;



  @IsOptional()
  @IsArray()
  amenities?: string[];



  @IsOptional()
  @IsArray()
  images?: string[];
   @IsOptional()
@IsString()
projectId?: string;
}