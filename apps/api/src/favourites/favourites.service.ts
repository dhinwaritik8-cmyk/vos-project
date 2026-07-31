import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';


@Injectable()
export class FavouritesService {

  constructor(
    private readonly prisma: PrismaService,
  ) {}


  async addFavourite(
    userId: string,
    propertyId: string,
  ) {

    return this.prisma.favourite.create({
      data: {
        userId,
        propertyId,
      },
      include: {
        property: {
          select: {
            id: true,
            title: true,
            price: true,
            location: true,
            type: true,
            images: true,
          },
        },
      },
    });

  }



  async getMyFavourites(
    userId: string,
  ) {

    return this.prisma.favourite.findMany({
      where: {
        userId,
      },

      include: {
        property: {
          select: {
            id: true,
            title: true,
            description: true,
            price: true,
            location: true,
            type: true,
            status: true,
            images: true,
          },
        },
      },

      orderBy: {
        createdAt: 'desc',
      },
    });

  }



  async removeFavourite(
    userId: string,
    propertyId: string,
  ) {

    return this.prisma.favourite.delete({
      where: {
        userId_propertyId: {
          userId,
          propertyId,
        },
      },
    });

  }

}