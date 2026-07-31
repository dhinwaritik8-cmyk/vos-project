import { Module } from '@nestjs/common';


import { PrismaModule } from '../prisma/prisma.module';


import { LeadFollowUpsService } from './lead-followups.service';

import { LeadFollowUpsController } from './lead-followups.controller';



@Module({

  imports:[

    PrismaModule,

  ],


  controllers:[

    LeadFollowUpsController,

  ],


  providers:[

    LeadFollowUpsService,

  ],


  exports:[

    LeadFollowUpsService,

  ],


})
export class LeadFollowUpsModule {}