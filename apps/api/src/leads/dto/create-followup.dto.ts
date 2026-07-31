import {
  IsDateString,
  IsOptional,
  IsString,
} from 'class-validator';



export class CreateFollowUpDto {


  @IsDateString()
  followUpDate:string;



  @IsOptional()
  @IsString()
  note?:string;



}