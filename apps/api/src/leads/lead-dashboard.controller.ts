import {
  Controller,
  Get,
  UseGuards,
  Param,
} from '@nestjs/common';



import {
  LeadDashboardService,
} from './lead-dashboard.service';



import {
  JwtAuthGuard,
} from '../auth/guards/jwt-auth.guard';



import {
  PermissionsGuard,
} from '../auth/guards/permissions.guard';



import {
  Permissions,
} from '../auth/decorators/permissions.decorator';



import {
  CurrentUser,
} from '../auth/decorators/current-user.decorator';





@Controller('lead-dashboard')
@UseGuards(JwtAuthGuard)
export class LeadDashboardController {



  constructor(
    private readonly service: LeadDashboardService,
  ) {}







  @Get('summary')
  @UseGuards(PermissionsGuard)
  @Permissions('leads.view')
  summary(){


    return this.service.summary();


  }








  @Get('agent')
  agentSummary(

    @CurrentUser()
    user:any,

  ){


    return this.service.agentSummary(

      user.id,

    );


  }








  @Get('agent/:id')
  @UseGuards(PermissionsGuard)
  @Permissions('leads.view')
  agentSummaryById(

    @Param('id')
    id:string,

  ){


    return this.service.agentSummary(

      id,

    );


  }



}