import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

import { CreateBookingPaymentDto } from './dto/create-booking-payment.dto';
import { UpdateBookingPaymentDto } from './dto/update-booking-payment.dto';

@Injectable()
export class BookingPaymentsService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async create(
    dto: CreateBookingPaymentDto,
  ) {
    const booking = await this.prisma.booking.findUnique({
      where: {
        id: dto.bookingId,
      },
      include: {
        payments: true,
      },
    });

    if (!booking) {
      throw new NotFoundException(
        'Booking not found',
      );
    }

    const totalPaid = booking.payments.reduce(
      (sum, payment) => sum + payment.amount,
      0,
    );

    if (totalPaid + dto.amount > booking.totalAmount) {
      throw new BadRequestException(
        'Payment exceeds booking amount',
      );
    }

    const receiptNumber = `RCPT-${Date.now()}`;

    console.log("💰 PAYMENT CREATE DTO:", dto);

    const payment = await this.prisma.bookingPayment.create({
      data: {
        bookingId: dto.bookingId,
        amount: dto.amount,
        paymentDate: dto.paymentDate
          ? new Date(dto.paymentDate)
          : new Date(),
        paymentMode: dto.paymentMode,
        transactionId: dto.transactionId,
        receiptNumber,
        notes: dto.notes,
      },

      include: {
        booking: {
          include: {
            customer: true,
            project: true,
            plot: true,
          },
        },
      },
    });


    const updatedTotalPaid = totalPaid + dto.amount;


    console.log(
      "PAYMENT CHECK:",
      {
        totalPaid,
        newPayment:dto.amount,
        updatedTotalPaid,
        bookingTotal:booking.totalAmount,
      }
    );


    if (updatedTotalPaid >= booking.totalAmount) {

      console.log("SETTING BOOKING COMPLETED");

      await this.prisma.booking.update({
        where:{
          id: dto.bookingId,
        },
        data:{
          status:"COMPLETED",
        },
      });

    }


    return payment;
  }

  async findAll() {
    return this.prisma.bookingPayment.findMany({
      include: {
        booking: {
          include: {
            customer: true,
            project: true,
            plot: true,
          },
        },
      },

      orderBy: {
        paymentDate: 'desc',
      },
    });
  }

  async findOne(
    id: string,
  ) {
    const payment =
      await this.prisma.bookingPayment.findUnique({
        where: {
          id,
        },

        include: {
          booking: {
            include: {
              customer: true,
              project: true,
              plot: true,
              payments: true,
            },
          },
        },
      });

    if (!payment) {
      throw new NotFoundException(
        'Payment not found',
      );
    }

    return payment;
  }

  async update(
    id: string,
    dto: UpdateBookingPaymentDto,
  ) {
    await this.findOne(id);

    return this.prisma.bookingPayment.update({
      where: {
        id,
      },

      data: {
        ...dto,

        ...(dto.paymentDate && {
          paymentDate: new Date(dto.paymentDate),
        }),
      },

      include: {
        booking: true,
      },
    });
  }

  async remove(
    id: string,
  ) {
    await this.findOne(id);

    return this.prisma.bookingPayment.delete({
      where: {
        id,
      },
    });
  }

  async getBookingPayments(
    bookingId: string,
  ) {
    return this.prisma.bookingPayment.findMany({
      where: {
        bookingId,
      },

      orderBy: {
        paymentDate: 'asc',
      },
    });
  }

  async getBookingSummary(
    bookingId: string,
  ) {
    const booking =
      await this.prisma.booking.findUnique({
        where: {
          id: bookingId,
        },

        include: {
          payments: true,
        },
      });

    if (!booking) {
      throw new NotFoundException(
        'Booking not found',
      );
    }

    const totalPaid =
      booking.payments.reduce(
        (sum, payment) => sum + payment.amount,
        0,
      );

    return {
      bookingId,

      bookingAmount: booking.totalAmount,

      totalPaid,

      balance: booking.totalAmount - totalPaid,

      paymentCount: booking.payments.length,

      payments: booking.payments,
    };
  }
}