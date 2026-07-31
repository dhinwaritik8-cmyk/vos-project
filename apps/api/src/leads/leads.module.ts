import { Module } from '@nestjs/common';
import { AgentLeadsService } from './agent/agent-leads.service';
import { AgentLeadsController } from './agent/agent-leads.controller';


import { PrismaModule } from '../prisma/prisma.module';
import { LeadNotesService } from './lead-notes.service';
import { LeadNotesController } from './lead-notes.controller';

import { BookingModule } from '../booking/booking.module';
import {
  LeadsController,
} from './leads.controller';
import { SiteVisitsService } from './site-visits.service';
import { SiteVisitsController } from './site-visits.controller';
import { LeadAssignmentService } from './lead-assignment.service';
import { LeadAssignmentController } from './lead-assignment.controller';
import {
  CustomerEnquiryController,
} from "./customer-enquiry.controller";
import {
  LeadsService,
} from './leads.service';




import {
  LeadActivitiesController,
} from './lead-activities.controller';



import {
  LeadActivitiesService,
} from './lead-activities.service';




import {
  LeadFollowUpsController,
} from './lead-followups.controller';



import {
  LeadFollowUpsService,
} from './lead-followups.service';




import {
  LeadDashboardController,
} from './lead-dashboard.controller';



import {
  LeadDashboardService,
} from './lead-dashboard.service';





@Module({

  imports: [
  PrismaModule,
  BookingModule,
],




  controllers:[

    LeadActivitiesController,

    LeadFollowUpsController,
CustomerEnquiryController,
    LeadDashboardController,
    LeadsController,
  LeadAssignmentController,
  LeadNotesController,
SiteVisitsController,
AgentLeadsController,
  ],




  providers:[
AgentLeadsService,

    LeadActivitiesService,

    LeadFollowUpsService,
LeadNotesService,
    LeadDashboardService,
    LeadsService,
  LeadAssignmentService,
  SiteVisitsService,

  ],




  exports:[

    LeadsService,

    LeadActivitiesService,

    LeadFollowUpsService,

    LeadDashboardService,

  ],


})
export class LeadsModule {}
