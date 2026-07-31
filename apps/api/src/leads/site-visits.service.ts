import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { LeadActivitiesService } from './lead-activities.service';

@Injectable()
export class SiteVisitsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly activities: LeadActivitiesService,
  ) {}

  async create(
    leadId: string,
    scheduledAt: Date,
    agentId?: string,
    notes?: string,
  ) {
    const lead = await this.prisma.lead.findUnique({
      where: { id: leadId },
    });

    if (!lead) {
      throw new NotFoundException('Lead not found');
    }

    if (lead.status === 'BOOKED') {
      throw new BadRequestException(
        'Cannot schedule a site visit for a booked lead',
      );
    }

    if (lead.status === 'LOST') {
      throw new BadRequestException(
        'Cannot schedule a site visit for a lost lead',
      );
    }

    const existingVisit = await this.prisma.siteVisit.findFirst({
      where: {
        leadId,
        status: {
          in: ['SCHEDULED', 'RESCHEDULED'],
        },
      },
    });

    if (existingVisit) {
      throw new BadRequestException(
        'A pending site visit already exists for this lead',
      );
    }

    const visit = await this.prisma.$transaction(async (tx) => {
      const createdVisit = await tx.siteVisit.create({
        data: {
          leadId,
          scheduledAt,
          agentId,
          notes,
        },
      });

      await tx.lead.update({
        where: {
          id: leadId,
        },
        data: {
          status: 'SITE_VISIT',
        },
      });

      return createdVisit;
    });

    await this.activities.create(
      leadId,
      'STATUS_CHANGE',
      `Site visit scheduled for ${scheduledAt.toLocaleString()}`,
      agentId,
    );

    return visit;
  }

  async findByLead(leadId: string) {
    return this.prisma.siteVisit.findMany({
      where: {
        leadId,
      },
      orderBy: {
        scheduledAt: 'desc',
      },
    });
  }

  async updateStatus(
    id: string,
    status: string,
  ) {
    const visit = await this.prisma.siteVisit.findUnique({
      where: {
        id,
      },
    });

    if (!visit) {
      throw new NotFoundException('Site visit not found');
    }

    const updatedVisit = await this.prisma.$transaction(async (tx) => {
      const updated = await tx.siteVisit.update({
        where: {
          id,
        },
        data: {
          status: status as any,
        },
      });

      if (status === 'COMPLETED') {
        await tx.lead.update({
          where: {
            id: visit.leadId,
          },
          data: {
            status: 'NEGOTIATION',
          },
        });
      }

      return updated;
    });

    if (status === 'COMPLETED') {
      await this.activities.create(
        visit.leadId,
        'STATUS_CHANGE',
        'Site visit completed. Lead moved to Negotiation.',
      );
    }

    if (status === 'CANCELLED') {
      await this.activities.create(
        visit.leadId,
        'STATUS_CHANGE',
        'Site visit cancelled.',
      );
    }

    if (status === 'RESCHEDULED') {
      await this.activities.create(
        visit.leadId,
        'STATUS_CHANGE',
        'Site visit rescheduled.',
      );
    }

    return updatedVisit;
  }

  async remove(id: string) {
    return this.prisma.siteVisit.delete({
      where: {
        id,
      },
    });
  }
}