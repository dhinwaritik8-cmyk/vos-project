import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';


@Injectable()
export class ReviewsService {

  constructor(
    private readonly prisma: PrismaService,
  ) {}



  async create(
    userId: string,
    propertyId: string,
    rating: number,
    comment?: string,
  ) {

    return this.prisma.review.create({

      data: {

        userId,

        propertyId,

        rating,

        comment,

      },

      include: {

        user: {

          select: {

            id: true,

            firstName: true,

            lastName: true,

          },

        },

      },

    });

  }



  async findByProperty(
    propertyId: string,
  ) {

    return this.prisma.review.findMany({

      where: {

        propertyId,

      },

      include: {

        user: {

          select: {

            id: true,

            firstName: true,

            lastName: true,

          },

        },

      },

      orderBy: {

        createdAt: 'desc',

      },

    });

  }



  async ratingSummary(
    propertyId: string,
  ) {

    const result =
      await this.prisma.review.aggregate({

        where: {
          propertyId,
        },

        _avg: {
          rating: true,
        },

        _count: {
          rating: true,
        },

      });


    return {

      averageRating:
        result._avg.rating || 0,

      totalReviews:
        result._count.rating,

    };

  }



  async remove(
    id: string,
    userId: string,
  ) {

    return this.prisma.review.deleteMany({

      where: {

        id,

        userId,

      },

    });

  }

}