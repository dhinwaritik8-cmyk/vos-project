import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { UpdateBookingDto } from './dto/update-booking.dto';

@Injectable()
export class BookingService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async findAll(user:any) {
    return this.prisma.booking.findMany({

      where:
      user.role === 'CUSTOMER'
      ? {
          customerId:user.id,
        }
      :
      user.role === 'EMPLOYEE'
      ? {
          lead:{
            agentId:user.id,
          },
        }
      :
      undefined,

      include: {
        customer: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            mobile: true,
          },
        },

        lead: true,

        project: {
          select: {
            id: true,
            name: true,
            location: true,
          },
        },

        plot: true,
      },

      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string, user?:any) {
    const booking = await this.prisma.booking.findUnique({
      where: {
        id,
      },

      include: {
        customer: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            mobile: true,
          },
        },

        lead: {
          include: {
            activities: {
              orderBy: {
                createdAt: 'desc',
              },
            },

            followUps: {
              orderBy: {
                followUpDate: 'asc',
              },
            },
          },
        },

        project: true,
        plot: true,
        payments: true,
      },
    });

    if (!booking) {
      throw new NotFoundException(
        'Booking not found',
      );
    }


    if(
      user.role === 'CUSTOMER'
      &&
      booking.customerId !== user.id
    ){
      throw new NotFoundException(
        'Booking not found',
      );
    }


    if(
      user.role === 'EMPLOYEE'
      &&
      booking.lead?.agentId !== user.id
    ){
      throw new NotFoundException(
        'Booking not found',
      );
    }


    return {

      ...booking,

      paymentSummary: {

        paid: 0,

        remaining:
          booking.totalAmount ||
          booking.bookingAmount ||
          0,

      },

    };
  }

  async update(
    id: string,
    updateBookingDto: UpdateBookingDto,
  ) {
    const booking = await this.prisma.booking.findUniqueOrThrow({
      where:{ id },
    });


    if (
      (booking.status === "COMPLETED" ||
       booking.status === "CANCELLED")
      &&
      updateBookingDto.status &&
      updateBookingDto.status !== booking.status
    ) {
      throw new BadRequestException(
        "Completed or cancelled booking cannot be changed"
      );
    }


    return this.prisma.booking.update({
      where: {
        id,
      },

      data: updateBookingDto,

      include: {
        customer: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            mobile: true,
          },
        },

        lead: true,
        project: true,
        plot: true,
        payments: true,
      },
    });
  }
async findByProject(projectId: string) {
  return this.prisma.booking.findMany({
    where: {
      projectId,
    },

    include: {
      customer: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
          mobile: true,
        },
      },

      lead: true,

      plot: true,
    },

    orderBy: {
      createdAt: "desc",
    },
  });
}
  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.booking.delete({
      where: {
        id,
      },
    });
  }
}