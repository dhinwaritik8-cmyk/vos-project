import { Injectable } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class LeadDashboardService {
  constructor(private readonly prisma: PrismaService) {}

 async summary() {
   const total = await this.prisma.lead.count();

   const booked = await this.prisma.lead.count({
  where: {
    status: 'BOOKED',
  },
});

    const pendingFollowUps = await this.prisma.leadFollowUp.count({
  where: {
    status: 'PENDING',
  },
});

    const todayFollowUps = await this.prisma.leadFollowUp.count({
     where: {
  status: 'PENDING',
  followUpDate: {
    gte: new Date(new Date().setHours(0, 0, 0, 0)),
    lte: new Date(new Date().setHours(23, 59, 59, 999)),
  },
},
    });

   const siteVisits = await this.prisma.siteVisit.groupBy({
  by: ['status'],
  _count: true,
});

    return {
      total,
      booked,
      pendingFollowUps,
      todayFollowUps,
      siteVisits,
    };
  }

  async agentSummary(agentId: string) {
    const total = await this.prisma.lead.count({
      where: {
        agentId,
      },
    });

    const booked = await this.prisma.lead.count({
      where: {
        agentId,
        status: 'BOOKED',
      },
    });

    const pendingFollowUps = await this.prisma.leadFollowUp.count({
      where: {
        lead: {
          agentId,
        },
        status: 'PENDING',
      },
    });

    const visits = await this.prisma.siteVisit.groupBy({
      by: ['status'],
      where: {
        lead: {
          agentId,
        },
      },
      _count: true,
    });

    return {
      total,
      booked,
      pendingFollowUps,
      visits,
    };
  }
}