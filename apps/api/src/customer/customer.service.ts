import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

import { ConflictException} from '@nestjs/common';
@Injectable()
export class CustomerService {

  constructor(
    private readonly prisma: PrismaService,
  ) {}



  async profile(
    userId: string,
  ) {

    return this.prisma.user.findUnique({
      where: {
        id: userId,
      },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        mobile: true,
        role: true,
        createdAt: true,
      },
    });

  }



  async updateProfile(
  userId: string,
  data: {
    firstName?: string;
    lastName?: string;
    mobile?: string;
  },
) {

  if (data.mobile) {

    const existingUser =
      await this.prisma.user.findFirst({
        where: {
          mobile: data.mobile,
          NOT: {
            id: userId,
          },
        },
      });


    if (existingUser) {
     throw new ConflictException(
  'Mobile number already in use',
);
    }

  }


  return this.prisma.user.update({
    where: {
      id: userId,
    },
    data,
    select: {
      id: true,
      firstName: true,
      lastName: true,
      email: true,
      mobile: true,
      role: true,
    },
  });

}


  async dashboard(
    userId: string,
  ) {

    const [
      favouriteCount,
      enquiryCount,
      recentFavourites,
      recentEnquiries,
    ] = await Promise.all([

      this.prisma.favourite.count({
        where: {
          userId,
        },
      }),

      this.prisma.lead.count({
        where: {
          userId,
        },
      }),

      this.prisma.favourite.findMany({
        where: {
          userId,
        },
        take: 5,
        orderBy: {
          createdAt: 'desc',
        },
        include: {
          property: {
            select: {
              id: true,
              title: true,
              price: true,
              location: true,
              images: true,
            },
          },
        },
      }),

      this.prisma.lead.findMany({
        where: {
          userId,
        },
        take: 5,
        orderBy: {
          createdAt: 'desc',
        },
        include: {
          property: {
            select: {
              id: true,
              title: true,
              location: true,
            },
          },
        },
      }),

    ]);


    return {
      favouriteCount,
      enquiryCount,
      recentFavourites,
      recentEnquiries,
    };

  }

}