import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';


import {
  PrismaService,
} from '../prisma/prisma.service';




@Injectable()
export class LeadNotesService {



constructor(
private readonly prisma:PrismaService,
){}






async create(

leadId:string,

note:string,

userId?:string,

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




return this.prisma.leadNote.create({

data:{


leadId,

note,

userId,


},


});



}








async findAll(

leadId:string,

){



return this.prisma.leadNote.findMany({

where:{

leadId,

},


orderBy:{

createdAt:"desc",

},


});


}





async remove(

id:string,

){



return this.prisma.leadNote.delete({

where:{

id,

},

});


}




}