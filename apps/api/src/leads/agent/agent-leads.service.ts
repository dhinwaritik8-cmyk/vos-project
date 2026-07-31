import {
  Injectable,
} from '@nestjs/common';


import {
  PrismaService,
} from '../../prisma/prisma.service';



@Injectable()
export class AgentLeadsService {


constructor(
private readonly prisma: PrismaService,
){}





async getMyLeads(

agentId:string,

){


return this.prisma.lead.findMany({

where:{
agentId,
},


include:{

property:{
  include:{
    project:true,
  },
},

project:true,

plot:true,

followUps:true,

activities:true,

},


orderBy:{

createdAt:"desc",

},


});


}






async getStats(

agentId:string,

){



const [

total,

newLeads,

followUps,

booked,

siteVisits,

]

=

await Promise.all([



this.prisma.lead.count({

where:{
agentId,
}

}),



this.prisma.lead.count({

where:{
agentId,
status:"NEW",
}

}),



this.prisma.leadFollowUp.count({

where:{
lead:{
agentId,
},
status:"PENDING",
}

}),



this.prisma.lead.count({

where:{
agentId,
status:"BOOKED",
}

}),



this.prisma.lead.count({

where:{
agentId,
status:"SITE_VISIT",
}

}),



]);





return {

total,

new:newLeads,

followUps,

booked,

siteVisits,

};


}



}
