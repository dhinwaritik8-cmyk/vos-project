import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';

import { EnquiriesService } from './enquiries.service';
import { CreateEnquiryDto } from './dto/create-enquiry.dto';
import { Public } from '../auth/decorators/public.decorator';


@Controller('enquiries')
export class EnquiriesController {


  constructor(
    private readonly enquiriesService: EnquiriesService,
  ){}



  @Public()
  @Post()
  create(
    @Body() dto:CreateEnquiryDto,
  ){

    return this.enquiriesService.create(dto);

  }



  @Get()
  findAll(){

    return this.enquiriesService.findAll();

  }



  @Get(':id')
  findOne(
    @Param('id') id:string,
  ){

    return this.enquiriesService.findOne(id);

  }



  @Patch(':id/status')
  updateStatus(
    @Param('id') id:string,
    @Body('status') status:string,
  ){

    return this.enquiriesService.updateStatus(
      id,
      status,
    );

  }



  @Patch(':id/convert')
  convertToLead(
    @Param('id') id:string,
  ){

    return this.enquiriesService.convertToLead(id);

  }


  @Delete(':id')
  remove(
    @Param('id') id:string,
  ){

    return this.enquiriesService.remove(id);

  }


}
