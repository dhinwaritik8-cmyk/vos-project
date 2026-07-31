import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';


import {
  SiteVisitsService,
} from './site-visits.service';




@Controller('site-visits')
export class SiteVisitsController {



constructor(

private readonly service:SiteVisitsService,

){}







@Post()

create(

@Body()

body:{

leadId:string;

scheduledAt:string;

agentId?:string;

notes?:string;

}

){



return this.service.create(

body.leadId,

new Date(body.scheduledAt),

body.agentId,

body.notes,

);


}








@Get('lead/:leadId')

findByLead(

@Param('leadId')

leadId:string,

){


return this.service.findByLead(

leadId,

);


}







@Patch(':id/status')

updateStatus(

@Param('id')

id:string,


@Body()

body:{
status:string;
}

){



return this.service.updateStatus(

id,

body.status,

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