import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BookingService } from '../booking/booking.service';
import { PrismaService } from '../prisma/prisma.service';
import { LeadActivitiesService } from './lead-activities.service';
import { CreateLeadDto } from './dto/create-lead.dto';
import { ConvertLeadBookingDto } from './dto/convert-lead-booking.dto';

@Injectable()
export class LeadsService {

 constructor(
  private readonly prisma: PrismaService,
  private readonly activities: LeadActivitiesService,
  private readonly bookingService: BookingService,
) {}



async create(
  dto: CreateLeadDto,
  userId?: string,
) {
  const existingLead = await this.prisma.lead.findFirst({
    where: {
      mobile: dto.mobile,

      ...(dto.propertyId && {
        propertyId: dto.propertyId,
      }),

      ...(dto.projectId && {
        projectId: dto.projectId,
      }),

      ...(dto.plotId && {
        plotId: dto.plotId,
      }),

      status: {
        not: 'BOOKED',
      },
    },
  });

  if (existingLead) {

    return {
      duplicate:true,
      lead:existingLead,
    };

  }

  const lead = await this.prisma.$transaction(async (tx) => {
    const createdLead = await tx.lead.create({
      data: {
        customerName: dto.customerName,
        mobile: dto.mobile,
        email: dto.email,
        message: dto.message,

        ...(dto.propertyId && {
          property: {
            connect: {
              id: dto.propertyId,
            },
          },
        }),

        ...(dto.projectId && {
          project: {
            connect: {
              id: dto.projectId,
            },
          },
        }),

        ...(dto.plotId && {
          plot: {
            connect: {
              id: dto.plotId,
            },
          },
        }),

        ...(userId && {
          user: {
            connect: {
              id: userId,
            },
          },
        }),

        ...(dto.agentId && {
          agent: {
            connect: {
              id: dto.agentId,
            },
          },
        }),
      },

      include: {
        property: true,
        project: true,
        plot: true,

        agent: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });

    await tx.leadActivity.create({
  data: {
    leadId: createdLead.id,
    type: 'CREATED',
    message: 'Lead created',

    ...(userId && {
      createdBy: userId,
    }),
  },
});

    return createdLead;
  });

  return lead;
}








  async findAll() {


    return this.prisma.lead.findMany({

      include:{



        property:{

          select:{

            id:true,

            title:true,

            agentId:true,

          },

        },



        project:true,



        plot:true,



        agent:{

          select:{

            id:true,

            firstName:true,

            lastName:true,

          },

        },



      },



      orderBy:{

        createdAt:'desc',

      },


    });


  }








  async findMyLeads(
    agentId:string,
  ) {


    return this.prisma.lead.findMany({

      where:{

        agentId,

      },



      include:{



        property:{

          select:{

            id:true,

            title:true,

            location:true,

            price:true,

          },

        },



        project:{

          select:{

            id:true,

            name:true,

            location:true,

          },

        },



        plot:true,



      },



      orderBy:{

        createdAt:'desc',

      },


    });


  }








  async findByProperty(
    propertyId:string,
  ) {


    return this.prisma.lead.findMany({

      where:{

        propertyId,

      },



      include:{

        plot:true,

        project:true,

      },



      orderBy:{

        createdAt:'desc',

      },


    });


  }








  async updateStatus(
  id: string,
  status: string,
) {
  const allowedStatus = [
    'NEW',
    'CONTACTED',
    'SITE_VISIT',
    'NEGOTIATION',
    'BOOKED',
    'LOST',
  ];

  if (!allowedStatus.includes(status)) {
    throw new BadRequestException('Invalid lead status');
  }

  const lead = await this.prisma.lead.findUnique({
    where: { id },
    include: {
      property: true,
      plot: true,
      project: true,
    },
  });

  if (!lead) {
    throw new NotFoundException('Lead not found');
  }

  await this.prisma.$transaction(async (tx) => {
    await tx.lead.update({
      where: { id },
      data: {
        status: status as any,
      },
    });

    if (status === 'BOOKED') {
      if (lead.plotId) {
        await tx.plot.update({
          where: {
            id: lead.plotId,
          },
          data: {
            status: 'BOOKED',
          },
        });
      }

      const existingBooking = await tx.booking.findUnique({
        where: {
          leadId: id,
        },
      });

      if (!existingBooking) {
        await tx.booking.create({
          data: {
            bookingNumber: `BK-${Date.now()}`,
            leadId: lead.id,
            customerId: lead.userId,
            projectId: lead.projectId || null,
            plotId: lead.plotId || null,
            bookingAmount: lead.property?.price || lead.plot?.price || 0,
            totalAmount: lead.property?.price || lead.plot?.price || 0,
          },
        });
      }
    }

    await tx.leadActivity.create({
      data: {
        leadId: id,
        type: 'STATUS_CHANGE',
        message: `Status changed to ${status}`,
      },
    });
  });

  return this.findOne(id);
}

async convertToBooking(
  id: string,
  dto: ConvertLeadBookingDto,
) {
  const lead = await this.prisma.lead.findUnique({
    where: { id },
  });

  if (!lead) {
    throw new NotFoundException('Lead not found');
  }

  await this.prisma.$transaction(async (tx) => {
    await tx.lead.update({
      where: { id },
      data: {
        status: 'BOOKED',
        userId: dto.userId,
        projectId: dto.projectId,
        plotId: dto.plotId,
      },
    });

    if (dto.plotId) {
      await tx.plot.update({
        where: { id: dto.plotId },
        data: {
          status: 'BOOKED',
        },
      });
    }

    const existingBooking = await tx.booking.findUnique({
      where: {
        leadId: id,
      },
    });

    if (!existingBooking) {
      await tx.booking.create({
        data: {
          bookingNumber: `BK-${Date.now()}`,
          leadId: id,
          customerId: dto.userId,
          projectId: dto.projectId,
          plotId: dto.plotId,
          bookingAmount: dto.bookingAmount ?? 0,
          totalAmount: dto.bookingAmount ?? 0,
        },
      });
    }

    await tx.leadActivity.create({
      data: {
        leadId: id,
        type: 'STATUS_CHANGE',
        message: 'Lead converted to booking',
      },
    });
  });

  return this.findOne(id);
}






  async assignLead(
    id:string,
    agentId:string,
  ) {



    const agent =
      await this.prisma.user.findUnique({

        where:{

          id:agentId,

        },

      });





    if(!agent){


      throw new NotFoundException(
        'Agent not found',
      );


    }






    if(agent.role !== 'EMPLOYEE'){


      throw new BadRequestException(
        'Selected user is not an agent',
      );


    }






    const lead =
await this.prisma.lead.update({

      where:{

        id,

      },



      data:{

        agentId,

      },



      include:{



        agent:{

          select:{

            id:true,

            firstName:true,

            lastName:true,

            email:true,

          },

        },



        project:true,


        property:{
  include:{
    project:true,
  },
},


        plot:true,


      },


    });
    await this.activities.create(

  id,

  'ASSIGNED',

  `Lead assigned to ${agent.firstName}`,

);


return lead;


  }


  async findOne(
    id:string,
  ) {


    return this.prisma.lead.findUnique({

      where:{
        id,
      },


      include:{


        property:{
  include:{
    project:true,
  },
},


        project:true,


        plot:true,



        agent:{

          select:{

            id:true,

            firstName:true,

            lastName:true,

            email:true,

            mobile:true,

          },

        },



        activities:{

          orderBy:{

            createdAt:'desc',

          },

        },



        followUps:{

          orderBy:{

            followUpDate:'asc',

          },

        },


      },


    });


  }







  async deleteLead(
    id:string,
  ){


    const lead =
      await this.prisma.lead.findUnique({

        where:{
          id,
        },

      });



    if(!lead){

      throw new NotFoundException(
        'Lead not found',
      );

    }



    return this.prisma.lead.delete({

      where:{
        id,
      },

    });


  }
}