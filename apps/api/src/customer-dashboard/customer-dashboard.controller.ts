import {
Controller,
Get,
Req,
UseGuards,
} from '@nestjs/common';


import {
CustomerDashboardService,
} from './customer-dashboard.service';


import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';



@Controller('customer')
export class CustomerDashboardController {



constructor(
private readonly service:CustomerDashboardService
){}




@Get('dashboard')
@UseGuards(JwtAuthGuard)
async dashboard(
@Req() req:any
){


return this.service.getDashboard(
req.user.id
);


}



}