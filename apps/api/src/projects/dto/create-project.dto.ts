import {
  IsArray,
  IsBoolean,
  IsDateString,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';


export class CreateProjectDto {


  @IsString()
  name: string;



  @IsOptional()
  @IsString()
  slug?: string;



  @IsOptional()
  @IsString()
  shortDescription?: string;



  @IsString()
  description: string;



  @IsString()
  location: string;



  @IsOptional()
  @IsString()
  city?: string;



  @IsOptional()
  @IsString()
  state?: string;



  @IsOptional()
  @IsNumber()
  latitude?: number;



  @IsOptional()
  @IsNumber()
  longitude?: number;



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
  walkthroughUrl?: string;



  @IsOptional()
  @IsString()
  virtualTourUrl?: string;



  @IsOptional()
  @IsString()
  heroImage?: string;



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
  highlights?: string[];



  @IsOptional()
  @IsArray()
  images?: string[];



  @IsOptional()
  @IsBoolean()
  isFeatured?: boolean;



  @IsOptional()
  @IsBoolean()
  isPublished?: boolean;



  @IsOptional()
  @IsString()
  seoTitle?: string;



  @IsOptional()
  @IsString()
  seoDescription?: string;

}