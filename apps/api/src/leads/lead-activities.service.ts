import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';


import { PrismaService } from '../prisma/prisma.service';



@Injectable()
export class LeadActivitiesService {


  constructor(
    private readonly prisma: PrismaService,
  ) {}





  async create(

    leadId:string,

    type:string,

    message?:string,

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





    return this.prisma.leadActivity.create({

      data:{


        leadId,


        type,


        message,


        createdBy,


      },

    });



  }








  async findByLead(

    leadId:string,

  ){


    return this.prisma.leadActivity.findMany({

      where:{

        leadId,

      },


      orderBy:{

        createdAt:'desc',

      },


    });



  }



}