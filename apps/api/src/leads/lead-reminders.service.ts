import {
  Injectable,
} from '@nestjs/common';


import {
  PrismaService,
} from '../prisma/prisma.service';




@Injectable()
export class LeadRemindersService {


  constructor(
    private readonly prisma: PrismaService,
  ) {}





  async todayReminders(){


    const start =
      new Date();


    start.setHours(
      0,
      0,
      0,
      0,
    );



    const end =
      new Date();


    end.setHours(
      23,
      59,
      59,
      999,
    );





    return this.prisma.leadFollowUp.findMany({

      where:{


        followUpDate:{

          gte:start,

          lte:end,

        },


        status:'PENDING',


      },



      include:{


        lead:{


          include:{


            property:true,


            project:true,


            plot:true,


            agent:true,


          },


        },


      },



      orderBy:{


        followUpDate:'asc',


      },


    });


  }







  async overdueReminders(){



    return this.prisma.leadFollowUp.findMany({

      where:{


        followUpDate:{

          lt:new Date(),

        },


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





}