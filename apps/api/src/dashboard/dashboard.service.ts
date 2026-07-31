import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';


@Injectable()
export class DashboardService {

  constructor(
    private readonly prisma: PrismaService,
  ) {}


  async adminDashboard() {

    const [
      totalUsers,
      totalProjects,
      totalProperties,
      totalLeads,
      newLeads,
      recentProperties,
      recentLeads,
      totalEmployees,
      totalCustomers,
      totalBookings,
      totalRevenue,
      pendingFollowUps,
      todayFollowUps,
    ] = await Promise.all([

      this.prisma.user.count(),

      this.prisma.project.count(),

      this.prisma.property.count(),

      this.prisma.lead.count(),

      this.prisma.lead.count({
        where: {
          status: 'NEW',
        },
      }),


      this.prisma.property.findMany({
        take: 5,
        orderBy: {
          createdAt: 'desc',
        },
        select: {
          id: true,
          title: true,
          price: true,
          location: true,
          type: true,
        },
      }),


      this.prisma.lead.findMany({
        take: 5,
        orderBy: {
          createdAt: 'desc',
        },
        select: {
          id: true,
          customerName: true,
          mobile: true,
          status: true,
        },
      }),

      this.prisma.user.count({
        where:{
          role:'EMPLOYEE',
        },
      }),

      this.prisma.user.count({
        where:{
          role:'CUSTOMER',
        },
      }),

      this.prisma.booking.count(),

      this.prisma.bookingPayment.aggregate({
        _sum:{
          amount:true,
        },
      }),

      this.prisma.leadFollowUp.count({
        where:{
          status:'PENDING',
        },
      }),

      this.prisma.leadFollowUp.count({
        where:{
          followUpDate:{
            gte:new Date(new Date().setHours(0,0,0,0)),
            lt:new Date(new Date().setHours(23,59,59,999)),
          },
        },
      }),

    ]);


    return {
      totalUsers,
      totalProjects,
      totalProperties,
      totalLeads,
      newLeads,
      recentProperties,
      recentLeads,

      totalEmployees,
      totalCustomers,
      totalBookings,

      totalRevenue:
        totalRevenue._sum.amount || 0,

      pendingFollowUps,
      todayFollowUps,
    };

  }



  async propertyAnalytics(
    agentId: string,
  ) {

    return this.prisma.property.findMany({

      where: {
        agentId,
      },

      select: {

        id: true,
        title: true,
        price: true,
        location: true,

        _count: {

          select: {

            views: true,
            leads: true,
            favourites: true,

          },

        },

      },

      orderBy: {
        createdAt: 'desc',
      },

    });

  }




  async agentAnalytics(
    agentId: string,
  ) {

    const [

      totalViews,
      totalLeads,
      totalFavourites,
      soldProperties,
      availableProperties,

    ] = await Promise.all([


      this.prisma.propertyView.count({

        where: {

          property: {
            agentId,
          },

        },

      }),



      this.prisma.lead.count({

        where: {

          agentId,

        },

      }),



      this.prisma.favourite.count({

        where: {

          property: {
            agentId,
          },

        },

      }),



      this.prisma.property.count({

        where: {

          agentId,

          status: 'SOLD',

        },

      }),



      this.prisma.property.count({

        where: {

          agentId,

          status: 'AVAILABLE',

        },

      }),


    ]);



    return {

      totalViews,

      totalLeads,

      totalFavourites,

      soldProperties,

      availableProperties,

    };

  }





  async leadAnalytics(
    agentId: string,
  ) {


    const [

      newLeads,
      contactedLeads,
      closedLeads,
      totalRevenue,

    ] = await Promise.all([



      this.prisma.lead.count({

        where: {

          agentId,

          status:'NEW',

        },

      }),




      this.prisma.lead.count({

        where: {

          agentId,

          status:'CONTACTED',

        },

      }),




      this.prisma.lead.count({

        where: {

          agentId,

          status:'BOOKED',

        },

      }),




      this.prisma.property.aggregate({

        where: {

          agentId,

          status:'SOLD',

        },

        _sum: {

          price:true,

        },

      }),



    ]);



    return {

      newLeads,

      contactedLeads,

      closedLeads,

      soldValue:
        totalRevenue._sum.price || 0,

    };


  }





  async agentDashboard(
    agentId:string,
  ) {


    const [

      myProperties,
      myLeads,
      newLeads,
      contactedLeads,
      closedLeads,

    ] = await Promise.all([



      this.prisma.property.count({

        where:{
          agentId,
        },

      }),




      this.prisma.lead.count({

        where:{
          agentId,
        },

      }),




      this.prisma.lead.count({

        where:{

          agentId,

          status:'NEW',

        },

      }),




      this.prisma.lead.count({

        where:{

          agentId,

          status:'CONTACTED',

        },

      }),




      this.prisma.lead.count({

        where:{

          agentId,

          status:'BOOKED',

        },

      }),



    ]);



    return {

      myProperties,

      myLeads,

      newLeads,

      contactedLeads,

      closedLeads,

    };


  }


}