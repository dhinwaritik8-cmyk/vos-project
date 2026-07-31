import {
  IsArray,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';


export class UpdatePropertyDto {


  @IsOptional()
  @IsString()
  title?: string;



  @IsOptional()
  @IsString()
  description?: string;



  @IsOptional()
  @IsNumber()
  price?: number;



  @IsOptional()
  @IsString()
  location?: string;



  @IsOptional()
  @IsString()
  category?: string;



  @IsOptional()
  @IsString()
  subType?: string;



  @IsOptional()
  @IsString()
  status?: string;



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
@IsString()
projectId?: string;
  @IsOptional()
  @IsArray()
  amenities?: string[];



  @IsOptional()
  @IsArray()
  images?: string[];

}