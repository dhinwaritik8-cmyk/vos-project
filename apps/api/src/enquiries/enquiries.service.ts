import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { LeadsService } from '../leads/leads.service';
import { CreateEnquiryDto } from './dto/create-enquiry.dto';


@Injectable()
export class EnquiriesService {

  constructor(
    private readonly prisma: PrismaService,
    private readonly leadsService: LeadsService,
  ) {}



  async create(
    dto: CreateEnquiryDto,
  ) {

    return this.prisma.enquiry.create({

      data: {

        name: dto.name,

        mobile: dto.mobile,

        email: dto.email,

        message: dto.message,

        projectId: dto.projectId,

        propertyId: dto.propertyId,

      },

    });

  }



  async findAll() {

    return this.prisma.enquiry.findMany({

      include: {

        project: true,

        property: true,

      },

      orderBy: {

        createdAt: 'desc',

      },

    });

  }



  async findOne(
    id:string,
  ) {

    const enquiry =
      await this.prisma.enquiry.findUnique({

        where:{
          id,
        },

        include:{
          project:true,
          property:true,
        },

      });



    if(!enquiry){

      throw new NotFoundException(
        "Enquiry not found",
      );

    }


    return enquiry;

  }



  async updateStatus(
    id:string,
    status:any,
  ){

    return this.prisma.enquiry.update({

      where:{
        id,
      },

      data:{
        status,
      },

    });

  }



  async remove(
    id:string,
  ){

    return this.prisma.enquiry.delete({

      where:{
        id,
      },

    });

  }



  async convertToLead(
    id:string,
  ){

    const enquiry =
      await this.findOne(id);


    const lead =
      await this.leadsService.create({

        customerName:
          enquiry.name,

        mobile:
          enquiry.mobile,

        email:
          enquiry.email || undefined,

        message:
          enquiry.message || undefined,

        projectId:
          enquiry.projectId || undefined,

        propertyId:
          enquiry.propertyId || undefined,

      });


    await this.prisma.enquiry.update({

      where:{
        id,
      },

      data:{
        status:"CONVERTED",
      },

    });


    return lead;

  }
}
