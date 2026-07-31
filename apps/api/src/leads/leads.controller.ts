import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Delete,
  Post,
  UseGuards,
} from '@nestjs/common';

import { ConvertLeadBookingDto } from './dto/convert-lead-booking.dto';

import {
  LeadsService,
} from './leads.service';



import {
  CreateLeadDto,
} from './dto/create-lead.dto';



import {
  Public,
} from '../auth/decorators/public.decorator';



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





@Controller('leads')
export class LeadsController {



  constructor(
    private readonly service: LeadsService,
  ) {}





@Post(':id/convert-booking')
@UseGuards(
  JwtAuthGuard,
  PermissionsGuard,
)
@Permissions('leads.update')
convertBooking(
  @Param('id')
  id: string,

  @Body()
  dto: ConvertLeadBookingDto,
) {
  return this.service.convertToBooking(
    id,
    dto,
  );
}

 @Post()
@Public()
create(
  @Body()
  dto: CreateLeadDto,
) {
  return this.service.create(
    dto,
  );
}








  @Post('customer')
  @UseGuards(JwtAuthGuard)
  createCustomer(

    @Body()
    dto:CreateLeadDto,


    @CurrentUser()
    user:any,

  ){

  return this.service.create(
  dto,
  user.id,
);

  }








  @Get()
  @UseGuards(
    JwtAuthGuard,
    PermissionsGuard,
  )
  @Permissions('leads.view')
  findAll(

    @CurrentUser()
    user:any,

  ){


    if(
      user.role === 'SUPER_ADMIN'
      ||
      user.role === 'ADMIN'
    ){

      return this.service.findAll();

    }



    return this.service.findMyLeads(
      user.id,
    );


  }








  @Get('my')
  @UseGuards(JwtAuthGuard)
  findMine(

    @CurrentUser()
    user:any,

  ){

    return this.service.findMyLeads(
      user.id,
    );

  }








  @Get('property/:id')
  @UseGuards(
    JwtAuthGuard,
    PermissionsGuard,
  )
  @Permissions('leads.view')
  findPropertyLeads(

    @Param('id')
    id:string,

  ){

    return this.service.findByProperty(
      id,
    );

  }








  @Patch(':id/status')
  @UseGuards(
    JwtAuthGuard,
    PermissionsGuard,
  )
  @Permissions('leads.update')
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








  @Patch(':id/assign')
  @UseGuards(
    JwtAuthGuard,
    PermissionsGuard,
  )
  @Permissions('leads.update')
  assign(

    @Param('id')
    id:string,


    @Body('agentId')
    agentId:string,

  ){

    return this.service.assignLead(

      id,

      agentId,

    );

  }
  @Get(':id')
  @UseGuards(
    JwtAuthGuard,
  )
  findOne(

    @Param('id')
    id:string,

  ){

    return this.service.findOne(
      id,
    );

  }







  @Delete(':id')
  @UseGuards(
    JwtAuthGuard,
    PermissionsGuard,
  )
  @Permissions('leads.delete')
  remove(

    @Param('id')
    id:string,

  ){

    return this.service.deleteLead(
      id,
    );

  }


}
