import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';

@Injectable()
export class ProjectsService {

  constructor(
    private readonly prisma: PrismaService,
  ) {}



async create(
  dto: CreateProjectDto,
  agentId?: string,
) {

  return this.prisma.project.create({

  data: {

  name: dto.name,

  description: dto.description,

  location: dto.location,

      developerName: dto.developerName,


      totalUnits: dto.totalUnits,

      availableUnits: dto.availableUnits,


      totalArea: dto.totalArea,


      priceRangeMin: dto.priceRangeMin,

      priceRangeMax: dto.priceRangeMax,


      reraNumber: dto.reraNumber,

      reraApproved:
        dto.reraApproved ?? false,


      launchDate:
        dto.launchDate
          ? new Date(dto.launchDate)
          : undefined,


      completionDate:
        dto.completionDate
          ? new Date(dto.completionDate)
          : undefined,


      brochureUrl: dto.brochureUrl,


      projectStatus: dto.projectStatus,

      projectType: dto.projectType,

slug: dto.slug || dto.name.toLowerCase().replace(/\s+/g, "-"),

shortDescription: dto.shortDescription,

city: dto.city,

state: dto.state,

latitude: dto.latitude,

longitude: dto.longitude,

heroImage: dto.heroImage,

walkthroughUrl: dto.walkthroughUrl,

virtualTourUrl: dto.virtualTourUrl,

highlights: dto.highlights || [],

isFeatured: dto.isFeatured ?? false,

isPublished: dto.isPublished ?? false,

seoTitle: dto.seoTitle,

seoDescription: dto.seoDescription,
      amenities:
        dto.amenities || [],


      images:
        dto.images || [],



      ...(agentId && {

        agent: {

          connect: {

            id: agentId,

          },

        },

      }),

    },

  });

}


  async findAll() {

    return this.prisma.project.findMany({

      include: {

        agent: {

          select: {

            id: true,

            firstName: true,

            lastName: true,

            email: true,

          },

        },


        properties: {

          select: {

            id: true,

            title: true,

            price: true,

            type: true,

            status: true,

          },

        },

      },


      orderBy: {

        createdAt: 'desc',

      },

    });

  }



  async findOne(
    id: string,
  ) {

    return this.prisma.project.findFirst({

      where: {

        OR: [
          {
            id,
          },
          {
            slug: id,
          },
        ],

      },


      include: {

        agent: {

          select: {

            id: true,

            firstName: true,

            lastName: true,

            email: true,

          },

        },
media: true,


        layouts:{

          include:{

            plots:true,

          },

        },


        properties: true,


      },

    });

  }



  async updateInventory(
  id: string,
) {

  const properties =
    await this.prisma.property.findMany({

      where: {
        projectId: id,
      },

      select: {
        price: true,
        area: true,
        status: true,
      },

    });



  const total =
    properties.length;



  const available =
    properties.filter(
      p => p.status === 'AVAILABLE',
    ).length;



  const prices =
    properties.map(
      p => p.price,
    );



  const areas =
    properties
      .map(p => p.area || 0);



  return this.prisma.project.update({

    where: {
      id,
    },


    data: {

      totalUnits: total,

      availableUnits: available,


      priceRangeMin:
        prices.length
          ? Math.min(...prices)
          : null,


      priceRangeMax:
        prices.length
          ? Math.max(...prices)
          : null,


      totalArea:
        areas.length
          ? areas.reduce(
              (a,b) => a + b,
              0,
            )
          : null,

    },

  });

}


async addProperty(
  projectId: string,
  propertyId: string,
) {

  return this.prisma.property.update({

    where: {
      id: propertyId,
    },

    data: {
      projectId,
    },

  });

}
async update(
  id: string,
  dto: UpdateProjectDto,
) {

  return this.prisma.project.update({

    where: {
      id,
    },


    data: {

      ...dto,


      ...(dto.launchDate && {
        launchDate: new Date(dto.launchDate),
      }),


      ...(dto.completionDate && {
        completionDate: new Date(dto.completionDate),
      }),

    },

  });

}
 async remove(
  id: string,
) {

  const project =
    await this.prisma.project.findFirst({

      where: {
        OR: [
          {
            id,
          },
          {
            slug: id,
          },
        ],
      },

    });


  if(!project){

    throw new Error(
      "Project not found"
    );

  }


  return this.prisma.project.delete({

    where: {
      id: project.id,
    },

  });

}

  async findPublic(){

    return this.prisma.project.findMany({

      where:{},

      orderBy:{
        createdAt:"desc",
      },


      include:{


        media:true,


        layouts:{

          include:{

            plots:true,

          },

        },


        properties:true,


      },


    });

  }

}