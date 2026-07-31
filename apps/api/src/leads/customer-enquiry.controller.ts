import {
  Body,
  Controller,
  Post,
} from "@nestjs/common";


import {
  PrismaService,
} from "../prisma/prisma.service";


import {
  CreateLeadEnquiryDto,
} from "./dto/create-lead-enquiry.dto";





@Controller("customer-enquiry")
export class CustomerEnquiryController {



constructor(

private readonly prisma: PrismaService,

){}







@Post()

async create(

@Body()
dto: CreateLeadEnquiryDto

){



const lead = await this.prisma.lead.create({

data:{


customerName:
dto.customerName,


mobile:
dto.mobile,


email:
dto.email,


message:
dto.message,


propertyId:
dto.propertyId || null,


projectId:
dto.projectId || null,


plotId:
dto.plotId || null,



source:

dto.propertyId

?

"PROPERTY_PAGE"

:

dto.projectId

?

"PROJECT_PAGE"

:

"WEBSITE",



status:"NEW",


},


});





return {


success:true,

message:
"Enquiry submitted successfully",

leadId:
lead.id,


};



}



}