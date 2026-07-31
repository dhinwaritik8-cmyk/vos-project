import {
  Controller,
  Get,
  Req,
} from '@nestjs/common';


import {
  AgentLeadsService,
} from './agent-leads.service';



@Controller('agent/leads')
export class AgentLeadsController {


constructor(
private readonly service:AgentLeadsService,
){}




@Get()

getMyLeads(

@Req() req:any

){


return this.service.getMyLeads(

req.user.id

);


}





@Get('stats')

getStats(

@Req() req:any

){


return this.service.getStats(

req.user.id

);


}



}
