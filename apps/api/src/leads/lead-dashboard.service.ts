import {
  Injectable,
} from '@nestjs/common';


import {
  PrismaService,
} from '../prisma/prisma.service';



@Injectable()
export class LeadDashboardService {


  constructor(
    private readonly prisma: PrismaService,
  ) {}






  async summary(){


    const [

      total,

      newLeads,

      contacted,

      siteVisits,

      negotiation,

      booked,

      lost,

    ] = await Promise.all([


      this.prisma.lead.count(),



      this.prisma.lead.count({

        where:{
          status:'NEW',
        },

      }),



      this.prisma.lead.count({

        where:{
          status:'CONTACTED',
        },

      }),



      this.prisma.lead.count({

        where:{
          status:'SITE_VISIT',
        },

      }),



      this.prisma.lead.count({

        where:{
          status:'NEGOTIATION',
        },

      }),



      this.prisma.lead.count({

        where:{
          status:'BOOKED',
        },

      }),



      this.prisma.lead.count({

        where:{
          status:'LOST',
        },

      }),


    ]);





    return {

      total,

      newLeads,

      contacted,

      siteVisits,

      negotiation,

      booked,

      lost,


      conversionRate:

      total > 0

      ?

      Number(
        (
          (booked / total)
          *
          100
        )
        .toFixed(2)
      )

      :

      0,


    };


  }









  async agentSummary(

    agentId:string,

  ){



    const [

      total,

      booked,

      pendingFollowUps,

      todayFollowUps,

      pendingVisits,

      completedVisits,

    ] = await Promise.all([




      this.prisma.lead.count({

        where:{
          agentId,
        },

      }),





      this.prisma.lead.count({

        where:{

          agentId,

          status:'BOOKED',

        },

      }),





      this.prisma.leadFollowUp.count({

        where:{

          lead:{
            agentId,
          },


          status:'PENDING',

        },

      }),






      this.prisma.leadFollowUp.count({

        where:{

          lead:{
            agentId,
          },


          followUpDate:{

            gte:new Date(

              new Date()

              .setHours(
                0,
                0,
                0,
                0
              )

            ),


            lte:new Date(

              new Date()

              .setHours(
                23,
                59,
                59,
                999
              )

            ),

          },


        },

      }),






      this.prisma.siteVisit.count({

        where:{

          lead:{
            agentId,
          },


          status:"SCHEDULED",

        },

      }),






      this.prisma.siteVisit.count({

        where:{

          lead:{
            agentId,
          },


          status:"COMPLETED",

        },

      }),



    ]);






    return {


      total,


      booked,


      pendingFollowUps,


      todayFollowUps,


      pendingVisits,


      completedVisits,



      conversionRate:


      total > 0


      ?


      Number(

        (

          (booked / total)

          *

          100

        )

        .toFixed(2)

      )


      :


      0,



    };



  }






}