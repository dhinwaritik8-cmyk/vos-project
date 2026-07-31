import {
  IsString,
  IsOptional,
  IsEmail,
} from 'class-validator';



export class CreateLeadDto {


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





  // Property enquiry

  @IsOptional()
  @IsString()
  propertyId?: string;





  // Project enquiry

  @IsOptional()
  @IsString()
  projectId?: string;





  // Plot enquiry

  @IsOptional()
  @IsString()
  plotId?: string;





  // Manual agent assignment

  @IsOptional()
  @IsString()
  agentId?: string;



}