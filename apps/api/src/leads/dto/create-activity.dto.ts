import {
  IsOptional,
  IsString,
} from 'class-validator';



export class CreateActivityDto {


  @IsString()
  type:string;



  @IsOptional()
  @IsString()
  message?:string;



}