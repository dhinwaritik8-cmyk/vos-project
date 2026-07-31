import {
  Body,
  Controller,
  Get,
  Patch,
  Post,
  Param,
  Query,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { UpdateUserStatusDto } from './dto/update-user-status.dto';
import { CreateUserDto } from './dto/create-user.dto';
import { UsersService } from './users.service';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../auth/guards/permissions.guard';
import { Permissions } from '../auth/decorators/permissions.decorator';


@Controller('users')
export class UsersController {

  constructor(
    private readonly usersService: UsersService,
  ) {}


  // All users
  @Get()
  @UseGuards(
    JwtAuthGuard,
    PermissionsGuard,
  )
  @Permissions('users.view')
  findAll(
    @Query('role') role?: string,
    @Query('status') status?: string,
  ) {

    return this.usersService.findAll(
      role,
      status,
    );

  }



  @Get('agents')
  @UseGuards(
    JwtAuthGuard,
    PermissionsGuard,
  )
  @Permissions('leads.assign')
  findAgents() {

    return this.usersService.findAgents();

  }


  // Customers list (Super Admin)
  @Get('customers')
  @UseGuards(
    JwtAuthGuard,
    PermissionsGuard,
  )
  @Permissions('users.view')
  customers() {

    return this.usersService.findCustomers();

  }



  // Customer details (Super Admin)
  @Get('customers/:id')
  @UseGuards(
    JwtAuthGuard,
    PermissionsGuard,
  )
  @Permissions('users.view')
  customerDetails(
    @Param('id') id:string,
  ){

    return this.usersService.findCustomerDetails(id);

  }






  @Post()
  @UseGuards(
    JwtAuthGuard,
    PermissionsGuard,
  )
  @Permissions('users.create')
  create(
    @Body() dto:CreateUserDto,
  ){

    return this.usersService.createEmployee(dto);

  }


  // Single user
  @Get(':id')
  @UseGuards(
    JwtAuthGuard,
    PermissionsGuard,
  )
  @Permissions('users.view')
  findOne(
    @Param('id') id:string,
  ){

    return this.usersService.getEmployeeDetails(id);

  }



  // Update status
  @Patch(':id/status')
  @UseGuards(
    JwtAuthGuard,
    PermissionsGuard,
  )
  @Permissions('users.view')
  updateStatus(
    @Param('id') id:string,
    @Body() dto: UpdateUserStatusDto,
  ){

   return this.usersService.updateStatus(
  id,
  dto.status,
);

  }


  @Patch(':id')
  @UseGuards(
    JwtAuthGuard,
    PermissionsGuard,
  )
  @Permissions('users.update')
  update(
    @Param('id') id:string,
    @Body() dto:any,
  ){

    return this.usersService.update(
      id,
      dto,
    );

  }



  @Delete(':id')
  @UseGuards(
    JwtAuthGuard,
    PermissionsGuard,
  )
  @Permissions('users.delete')
  remove(
    @Param('id') id:string,
  ){

    return this.usersService.remove(id);

  }

}