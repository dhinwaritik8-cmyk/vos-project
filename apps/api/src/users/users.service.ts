import { Injectable, ConflictException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {

  constructor(
    private prisma: PrismaService,
  ) {}


  async findOne(id:string){

    return this.prisma.user.findUnique({
      where:{
        id,
      },
      select:{
        id:true,
        firstName:true,
        lastName:true,
        email:true,
        mobile:true,
        role:true,
        status:true,
        createdAt:true,
      },
    });

  }



  async findAgents(){

    return this.prisma.user.findMany({

      where:{
        role:'EMPLOYEE',
      },

      select:{
        id:true,
        firstName:true,
        lastName:true,
        email:true,
        mobile:true,
      },

      orderBy:{
        firstName:'asc',
      },

    });

  }



  async updateStatus(
    id:string,
    status:string,
  ){

    return this.prisma.user.update({

      where:{
        id,
      },

      data:{
        status: status as any,
      },

      select:{
        id:true,
        firstName:true,
        lastName:true,
        email:true,
        status:true,
        role:true,
      },

    });

  }



  async findByEmail(email:string){

    return this.prisma.user.findUnique({

      where:{
        email,
      },

      include:{
        permissions:true,
      },

    });

  }



  findById(id:string){

    return this.prisma.user.findUnique({

      where:{
        id,
      },

    });

  }



  async create(data:any){

    return this.prisma.user.create({

      data,

      include:{
        permissions:true,
      },

    });

  }



  async findCustomers(){

    return this.prisma.user.findMany({

      where:{
        role:'CUSTOMER',
      },

      select:{
        id:true,
        firstName:true,
        lastName:true,
        email:true,
        mobile:true,
        status:true,
        createdAt:true,

        _count:{
          select:{
            bookings:true,
            leads:true,
          },
        },

      },

      orderBy:{
        createdAt:'desc',
      },

    });

  }



  async findCustomerDetails(
    id:string,
  ){

    const customer = await this.prisma.user.findUnique({

      where:{
        id,
      },

      select:{

        id:true,
        firstName:true,
        lastName:true,
        email:true,
        mobile:true,
        status:true,
        createdAt:true,

        leads:{
          include:{
            property:true,
            project:true,
          },
          orderBy:{
            createdAt:'desc',
          },
        },


        bookings:{
          include:{
            project:true,
            plot:true,
            payments:true,
          },
          orderBy:{
            createdAt:'desc',
          },
        },

      },

    });


    if(!customer){
      return null;
    }


    const totalPurchase =
      customer.bookings.reduce(
        (sum,b)=> sum + b.totalAmount,
        0
      );


    const totalPaid =
      customer.bookings.reduce(
        (sum,b)=>
          sum +
          b.payments.reduce(
            (p,pay)=>p + pay.amount,
            0
          ),
        0
      );


    return {

      ...customer,

      paymentSummary:{

        totalPurchase,

        totalPaid,

        pendingAmount:
          totalPurchase - totalPaid,

      },

    };

  }



  async findAll(
    role?: string,
    status?: string,
  ){

    return this.prisma.user.findMany({

      where:{

        ...(role && {
          role: role as any,
        }),

        ...(status && {
          status: status as any,
        }),

      },

      select:{

        id:true,
        firstName:true,
        lastName:true,
        email:true,
        mobile:true,
        role:true,
        status:true,

      },

      orderBy:{
        createdAt:'desc',
      },

    });

  }

  async createEmployee(dto:any){

    const password =
      await bcrypt.hash(
        dto.password,
        10,
      );


    return this.prisma.user.create({

      data:{

        firstName:dto.firstName,
        lastName:dto.lastName,

        email:dto.email,
        mobile:dto.mobile,

        password,

        role:"EMPLOYEE",
        status:"ACTIVE",

      },

      select:{

        id:true,
        firstName:true,
        lastName:true,
        email:true,
        mobile:true,
        role:true,
        status:true,

      },

    });

  }


  async update(
    id:string,
    data:any,
  ){

    return this.prisma.user.update({

      where:{
        id,
      },

      data,

      select:{
        id:true,
        firstName:true,
        lastName:true,
        email:true,
        mobile:true,
        role:true,
        status:true,
      },

    });

  }



  async remove(id:string){

    return this.prisma.user.delete({

      where:{
        id,
      },

    });

  }



  async getEmployeeDetails(id:string){

    return this.prisma.user.findUnique({

      where:{
        id,
      },

      select:{

        id:true,
        firstName:true,
        lastName:true,
        email:true,
        mobile:true,
        role:true,
        status:true,
        createdAt:true,

        _count:{
          select:{
            assignedLeads:true,
            bookings:true,
            properties:true,
          },
        },

      },

    });

  }

}
