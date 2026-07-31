import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';


import { PrismaService } from '../prisma/prisma.service';



@Injectable()
export class LeadFollowUpsService {


  constructor(
    private readonly prisma: PrismaService,
  ) {}




  async create(

    leadId:string,

    followUpDate:Date,

    note?:string,

    createdBy?:string,

  ){


    const lead =
      await this.prisma.lead.findUnique({

        where:{
          id:leadId,
        },

      });



    if(!lead){

      throw new NotFoundException(
        'Lead not found',
      );

    }



    return this.prisma.leadFollowUp.create({

      data:{

        leadId,

        followUpDate,

        note,

        createdBy,

      },

      include:{

        lead:true,

      },

    });


  }







  async findByLead(

    leadId:string,

  ){


    return this.prisma.leadFollowUp.findMany({

      where:{

        leadId,

      },

      include:{

        lead:{

          include:{

            project:true,

            property:{
  include:{
    project:true,
  }
},

            plot:true,

          }

        }

      },


      orderBy:{

        followUpDate:'asc',

      },


    });


  }







  async updateStatus(

    id:string,

    status:string,

  ){


    return this.prisma.leadFollowUp.update({

      where:{

        id,

      },


      data:{

        status,

      },


    });


  }







  async findPending(){


    return this.prisma.leadFollowUp.findMany({

      where:{

        status:'PENDING',

      },


      include:{

        lead:true,

      },


      orderBy:{

        followUpDate:'asc',

      },


    });


  }





async findPendingByAgent(agentId:string){

return this.prisma.leadFollowUp.findMany({

where:{
status:"PENDING",
lead:{
agentId,
},
},

include:{
lead:true,
},

orderBy:{
followUpDate:"asc",
},

});

}

}