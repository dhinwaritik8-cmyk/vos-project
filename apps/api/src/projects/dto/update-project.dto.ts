import {
  IsArray,
  IsBoolean,
  IsDateString,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';


export class UpdateProjectDto {


  @IsOptional()
  @IsString()
  name?: string;



  @IsOptional()
  @IsString()
  description?: string;



  @IsOptional()
  @IsString()
  location?: string;



  @IsOptional()
  @IsString()
  developerName?: string;



  @IsOptional()
  @IsNumber()
  totalUnits?: number;



  @IsOptional()
  @IsNumber()
  availableUnits?: number;



  @IsOptional()
  @IsNumber()
  totalArea?: number;



  @IsOptional()
  @IsNumber()
  priceRangeMin?: number;



  @IsOptional()
  @IsNumber()
  priceRangeMax?: number;



  @IsOptional()
  @IsString()
  reraNumber?: string;



  @IsOptional()
  @IsBoolean()
  reraApproved?: boolean;



  @IsOptional()
  @IsDateString()
  launchDate?: string;



  @IsOptional()
  @IsDateString()
  completionDate?: string;



  @IsOptional()
  @IsString()
  brochureUrl?: string;



  @IsOptional()
  @IsString()
  projectStatus?: string;



  @IsOptional()
  @IsString()
  projectType?: string;



  @IsOptional()
  @IsArray()
  amenities?: string[];



  @IsOptional()
  @IsArray()
  images?: string[];

}