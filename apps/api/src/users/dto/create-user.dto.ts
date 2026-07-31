import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';


export class CreateUserDto {

  @IsString()
  @IsNotEmpty()
  firstName:string;


  @IsOptional()
  @IsString()
  lastName?:string;


  @IsEmail()
  email:string;


  @IsOptional()
  @IsString()
  mobile?:string;


  @IsString()
  @IsNotEmpty()
  password:string;

}
