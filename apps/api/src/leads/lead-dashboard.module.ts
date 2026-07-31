import { Module } from '@nestjs/common';


import { PrismaModule } from '../prisma/prisma.module';


import { LeadDashboardService } from './lead-dashboard.service';

import { LeadDashboardController } from './lead-dashboard.controller';



@Module({

  imports:[

    PrismaModule,

  ],



  controllers:[

    LeadDashboardController,

  ],



  providers:[

    LeadDashboardService,

  ],



  exports:[

    LeadDashboardService,

  ],


})
export class LeadDashboardModule {}