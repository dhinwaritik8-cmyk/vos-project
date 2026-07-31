import {
  IsEmail,
  IsOptional,
  IsString,
  MinLength,
  IsEnum,
} from 'class-validator';


import {
  UserRole,
} from '@prisma/client';



export class RegisterDto {


  @IsString()
  firstName: string;



  @IsOptional()
  @IsString()
  lastName?: string;



  @IsEmail()
  email: string;



  @IsOptional()
  @IsString()
  mobile?: string;



  @IsString()
  @MinLength(8)
  password: string;



  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;


}