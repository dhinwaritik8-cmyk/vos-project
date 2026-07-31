import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';


import {
  PrismaService,
} from '../prisma/prisma.service';



@Injectable()
export class LeadAssignmentService {


constructor(
private readonly prisma:PrismaService,
){}





async assign(

leadId:string,

agentId:string,

assignedBy?:string,

){



const lead =
await this.prisma.lead.findUnique({

where:{
id:leadId,
},

});



if(!lead){

throw new NotFoundException(
"Lead not found"
);

}





const assignment =

await this.prisma.leadAssignment.create({

data:{


leadId,

agentId,

assignedBy,


},


});





await this.prisma.lead.update({

where:{
id:leadId,
},


data:{
agentId,
},


});





return assignment;


}








async history(

leadId:string,

){


return this.prisma.leadAssignment.findMany({

where:{
leadId,
},


orderBy:{

createdAt:"desc",

},


});


}





}