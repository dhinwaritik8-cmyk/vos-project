import { Module } from '@nestjs/common';

import { LeadActivitiesService } from './lead-activities.service';
import { LeadActivitiesController } from './lead-activities.controller';

import { PrismaModule } from '../prisma/prisma.module';



@Module({

  imports:[
    PrismaModule,
  ],


  controllers:[
    LeadActivitiesController,
  ],


  providers:[
    LeadActivitiesService,
  ],


  exports:[
    LeadActivitiesService,
  ],

})
export class LeadActivitiesModule {}