import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';


import {
  LeadFollowUpsService,
} from './lead-followups.service';


import {
  JwtAuthGuard,
} from '../auth/guards/jwt-auth.guard';


import {
  CurrentUser,
} from '../auth/decorators/current-user.decorator';


import {
  CreateFollowUpDto,
} from './dto/create-followup.dto';



@Controller('lead-followups')
@UseGuards(JwtAuthGuard)
export class LeadFollowUpsController {



  constructor(
    private readonly service: LeadFollowUpsService,
  ) {}







  @Post(':leadId')
  create(

    @Param('leadId')
    leadId:string,


    @Body()
    dto:CreateFollowUpDto,


    @CurrentUser()
    user:any,

  ){


    return this.service.create(

      leadId,

      new Date(dto.followUpDate),

      dto.note,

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








  @Get('pending/all')
  findPending(){


    return this.service.findPending();


  }








  @Patch(':id/status')
  updateStatus(

    @Param('id')
    id:string,


    @Body('status')
    status:string,

  ){


    return this.service.updateStatus(

      id,

      status,

    );


  }








  @Get('pending/my')
  findMyPending(

    @CurrentUser()
    user:any,

  ){

    return this.service.findPendingByAgent(
      user.id,
    );

  }

}