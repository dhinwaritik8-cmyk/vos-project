import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

import { CreatePropertyDto } from './dto/create-property.dto';
import { UpdatePropertyDto } from './dto/update-property.dto';
import {
  BadRequestException,
} from '@nestjs/common';
@Injectable()
export class PropertiesService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

async create(
  dto: CreatePropertyDto,
  agentId?: string,
){

  try {

  return await this.prisma.property.create({

data: {

  title: dto.title,

  description: dto.description,

  price: dto.price,

  location: dto.location,

      type: dto.type,

      status: 'AVAILABLE',

      category: dto.category,

      subType: dto.subType,

      bedrooms: dto.bedrooms,

      bathrooms: dto.bathrooms,

      area: dto.area,

      floors: dto.floors,

      floorNumber: dto.floorNumber,

      facing: dto.facing,

      amenities: dto.amenities || [],

      images: dto.images || [],


      ...(dto.projectId && {
        project: {
          connect: {
            id: dto.projectId,
          },
        },
      }),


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
catch(error:any){

  console.log("PROPERTY CREATE ERROR:", error.code);


  if(
    error.code === "P2002"
  ){

    throw new BadRequestException(
      "This plot number already exists in this project"
    );

  }


  throw error;

}
}
async findByProject(
  projectId:string,
){

  return this.prisma.property.findMany({

    where:{
      projectId,
    },

    orderBy:{
      createdAt:"desc",
    },

  });

}

 async findAll(filters?: {
  location?: string;
  type?: string;
  status?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
}) {

  const {
    location,
    type,
    status,
    minPrice,
    maxPrice,
    bedrooms,
  } = filters || {};


  return this.prisma.property.findMany({

    where: {

      ...(location && {
        location: {
          contains: location,
          mode: 'insensitive',
        },
      }),


      ...(type && {
        type: type as any,
      }),


      ...(status && {
        status: status as any,
      }),


      ...((minPrice || maxPrice) && {
        price: {
          ...(minPrice && {
            gte: minPrice,
          }),

          ...(maxPrice && {
            lte: maxPrice,
          }),
        },
      }),


      ...(bedrooms && {
        bedrooms: {
          gte: bedrooms,
        },
      }),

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

      reviews: {
        take: 3,
        orderBy: {
          createdAt: 'desc',
        },
        select: {
          rating: true,
          comment: true,
        },
      },


      _count: {
        select: {
          views: true,
          leads: true,
          favourites: true,
          reviews: true,
        },
      },

    },


    orderBy: {
      createdAt: 'desc',
    },

  });

}

async findOne(id: string) {

  const property =
    await this.prisma.property.findUnique({

      where: {
        id,
      },

      include: {

        agent: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            mobile: true,
          },
        },
media: true,

        reviews: {

          take: 5,

          orderBy: {
            createdAt: 'desc',
          },

          include: {

            user: {
              select: {
                firstName: true,
                lastName: true,
              },
            },

          },

        },


        _count: {

          select: {

            views: true,
            leads: true,
            favourites: true,
            reviews: true,

          },

        },

      },

    });


  if (!property) {
    return null;
  }


  const rating =
    await this.prisma.review.aggregate({

      where: {
        propertyId: id,
      },

      _avg: {
        rating: true,
      },

    });



  return {

    ...property,

    averageRating:
      rating._avg.rating || 0,

  };

}
  async update(
  id: string,
  dto: UpdatePropertyDto,
) {

  return this.prisma.property.update({

    where: {
      id,
    },

    data: {

      ...dto,

      ...(dto.status && {
        status: dto.status as any,
      }),

    },

  });

}

async updateStatus(
  id: string,
  status: string,
) {

  return this.prisma.property.update({

    where: {
      id,
    },

    data: {
      status: status as any,
    },

  });

}
  async addImages(
    id: string,
    images: string[],
  ) {
    const property =
      await this.prisma.property.findUnique({
        where: {
          id,
        },
      });

    if (!property) {
      throw new Error('Property not found');
    }

    return this.prisma.property.update({
      where: {
        id,
      },
      data: {
        images: [
          ...property.images,
          ...images,
        ],
      },
    });
  }


  async remove(id: string) {
    return this.prisma.property.delete({
      where: {
        id,
      },
    });
  }
}