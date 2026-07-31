import { Module } from '@nestjs/common';

import { EnquiriesController } from './enquiries.controller';
import { EnquiriesService } from './enquiries.service';
import { PrismaService } from '../prisma/prisma.service';
import { LeadsModule } from '../leads/leads.module';

@Module({
  imports:[LeadsModule],
  controllers: [
    EnquiriesController,
  ],
  providers: [
    EnquiriesService,
    PrismaService,
  ],
})
export class EnquiriesModule {}
