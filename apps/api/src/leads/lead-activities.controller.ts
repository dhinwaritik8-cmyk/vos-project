import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';


import { LeadActivitiesService } from './lead-activities.service';


import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

import { CurrentUser } from '../auth/decorators/current-user.decorator';



@Controller('lead-activities')
@UseGuards(JwtAuthGuard)
export class LeadActivitiesController {


  constructor(
    private readonly service: LeadActivitiesService,
  ) {}





  @Post(':leadId')
  create(

    @Param('leadId')
    leadId:string,


    @Body()
    body:any,


    @CurrentUser()
    user:any,

  ){

    return this.service.create(

      leadId,

      body.type,

      body.message,

      user.id,

    );

  }








  @Get(':leadId')
  findByLead(

    @Param('leadId')
    leadId:string,

  ){

    return this.service.findByLead(

      leadId,

    );

  }



}