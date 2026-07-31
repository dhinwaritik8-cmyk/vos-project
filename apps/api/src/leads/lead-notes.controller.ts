import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
} from '@nestjs/common';


import {
  LeadNotesService,
} from './lead-notes.service';




@Controller('lead-notes')
export class LeadNotesController {



constructor(

private readonly service:LeadNotesService,

){}







@Post()

create(

@Body()

body:{
  leadId:string;
  note:string;
  userId?:string;
}

){


return this.service.create(

body.leadId,

body.note,

body.userId,

);


}







@Get(':leadId')

findAll(

@Param('leadId')

leadId:string,

){


return this.service.findAll(

leadId,

);


}







@Delete(':id')

remove(

@Param('id')

id:string,

){


return this.service.remove(

id,

);


}



}