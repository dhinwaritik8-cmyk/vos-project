import {
  IsOptional,
  IsString,
} from 'class-validator';


export class CreateEnquiryDto {

  @IsString()
  name:string;


  @IsString()
  mobile:string;


  @IsOptional()
  @IsString()
  email?:string;


  @IsOptional()
  @IsString()
  message?:string;


  @IsOptional()
  @IsString()
  projectId?:string;


  @IsOptional()
  @IsString()
  propertyId?:string;

}
