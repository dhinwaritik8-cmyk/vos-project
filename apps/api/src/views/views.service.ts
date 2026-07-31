import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';


@Injectable()
export class ViewsService {

  constructor(
    private readonly prisma: PrismaService,
  ) {}



  async addView(
    propertyId: string,
    userId?: string,
    ipAddress?: string,
  ) {

    return this.prisma.propertyView.create({

      data: {

        propertyId,

        userId,

        ipAddress,

      },

    });

  }



  async getPropertyViews(
    propertyId: string,
  ) {

    return this.prisma.propertyView.count({

      where: {

        propertyId,

      },

    });

  }



  async getRecentViews(
    propertyId: string,
  ) {

    return this.prisma.propertyView.findMany({

      where: {

        propertyId,

      },

      orderBy: {

        createdAt: 'desc',

      },

      take: 10,

    });

  }

}