import {
  IsEmail,
  IsOptional,
  IsString,
} from "class-validator";



export class CreateLeadEnquiryDto {


  @IsString()
  customerName: string;



  @IsString()
  mobile: string;



  @IsOptional()
  @IsEmail()
  email?: string;



  @IsOptional()
  @IsString()
  message?: string;



  @IsOptional()
  @IsString()
  propertyId?: string;



  @IsOptional()
  @IsString()
  projectId?: string;



  @IsOptional()
  @IsString()
  plotId?: string;


}