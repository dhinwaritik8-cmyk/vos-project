import {
Controller,
Post,
Get,
Param,
Body,
} from '@nestjs/common';


import {
LeadAssignmentService,
} from './lead-assignment.service';



@Controller('lead-assignments')
export class LeadAssignmentController{


constructor(
private readonly service:LeadAssignmentService,
){}




@Post()

assign(

@Body()
body:{
leadId:string;
agentId:string;
assignedBy?:string;
}

){

return this.service.assign(

body.leadId,

body.agentId,

body.assignedBy,

);

}






@Get(':leadId')

history(

@Param('leadId')
leadId:string,

){

return this.service.history(
leadId,
);

}



}