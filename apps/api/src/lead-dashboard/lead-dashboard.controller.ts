import {
  Controller,
  Get,
  Req,
  UseGuards,
} from '@nestjs/common';


import {
  LeadDashboardService,
} from './lead-dashboard.service';


import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';


@Controller('lead-dashboard')
@UseGuards(JwtAuthGuard)
export class LeadDashboardController {



constructor(
private readonly service:LeadDashboardService,
){}






@Get('summary')
async summary(
@Req() req:any,
){


return this.service.summary();

}








@Get('agent')
async agent(
@Req() req:any,
){


return this.service.agentSummary(

req.user.sub,

);


}



}