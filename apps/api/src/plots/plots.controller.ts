import {
Controller,
Post,
Body,
Get,
Param,
UseGuards
} from '@nestjs/common';


import {PlotsService} from './plots.service';

import {CreatePlotDto} from './dto/create-plot.dto';


@Controller('plots')
export class PlotsController{


constructor(
private plotsService:PlotsService
){}



@Post()

create(
@Body() dto:CreatePlotDto
){

return this.plotsService.create(dto);

}



@Get('layout/:id')

findByLayout(
@Param('id') id:string
){

return this.plotsService.findByLayout(id);

}


}