import {
  IsEnum,
  IsOptional,
  IsString,
} from 'class-validator';


export enum MediaType {

  IMAGE = "IMAGE",

  VIDEO = "VIDEO",

  VIRTUAL_TOUR = "VIRTUAL_TOUR",

  MODEL_3D = "MODEL_3D",

  FLOOR_PLAN = "FLOOR_PLAN",

  BROCHURE = "BROCHURE",

}



export enum MediaCategory {

  GENERAL = "GENERAL",

  LOGO = "LOGO",

  FAVICON = "FAVICON",

  HERO = "HERO",

  ABOUT = "ABOUT",

  PROJECT_COVER = "PROJECT_COVER",

  PROJECT_GALLERY = "PROJECT_GALLERY",

  PROJECT_VIDEO = "PROJECT_VIDEO",

  WALKTHROUGH = "WALKTHROUGH",

  VIRTUAL_TOUR = "VIRTUAL_TOUR",

  MODEL_3D = "MODEL_3D",

  BROCHURE = "BROCHURE",

  PROPERTY_IMAGE = "PROPERTY_IMAGE",

  PROPERTY_VIDEO = "PROPERTY_VIDEO",

  FLOOR_PLAN = "FLOOR_PLAN",

}



export class CreateMediaDto {


  @IsEnum(MediaType)
  type: MediaType;


  @IsString()
  url:string;


  @IsOptional()
  @IsEnum(MediaCategory)
  category?: MediaCategory;


  @IsOptional()
  @IsString()
  fileName?: string;


  @IsOptional()
  @IsString()
  originalName?: string;


  @IsOptional()
  @IsString()
  mimeType?: string;


  @IsOptional()
  size?: number;


  @IsOptional()
  @IsString()
  projectId?:string;


  @IsOptional()
  @IsString()
  propertyId?:string;


}