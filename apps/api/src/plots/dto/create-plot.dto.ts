import {
 IsString,
 IsOptional,
 IsNumber
} from 'class-validator';


export class CreatePlotDto {


@IsString()
plotNumber:string;


@IsOptional()
@IsNumber()
area?:number;


@IsOptional()
@IsNumber()
price?:number;


@IsOptional()
@IsString()
facing?:string;


@IsString()
layoutId:string;


@IsOptional()
geometry?:any;


}