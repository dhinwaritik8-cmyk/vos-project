import { Public } from '../auth/decorators/public.decorator';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';


import { ProjectsService } from './projects.service';

import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';


import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../auth/guards/permissions.guard';

import { Permissions } from '../auth/decorators/permissions.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';



@Controller('projects')
export class ProjectsController {


  constructor(
    private readonly projectsService: ProjectsService,
  ) {}



  @Public()
  @Public()
@Get('public')
  async publicProjects() {
    return this.projectsService.findPublic();
  }

  @Get()
  findAll() {

    return this.projectsService.findAll();

  }
@Public()
@Get('public/:slug')
async publicProject(
  @Param('slug') slug:string,
){
  return this.projectsService.findOne(slug);
}


  @Get(':id')
  findOne(
    @Param('id') id: string,
  ) {

    return this.projectsService.findOne(id);

  }



  @Post()
  @UseGuards(
    JwtAuthGuard,
    PermissionsGuard,
  )
  @Permissions('property.create')
  create(
    @Body() dto: CreateProjectDto,
    @CurrentUser() user: any,
  ) {

return this.projectsService.create(
  dto,
  user.id,
);
  }



  @Patch(':id')
  @UseGuards(
    JwtAuthGuard,
    PermissionsGuard,
  )
  @Permissions('property.update')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateProjectDto,
  ) {

    return this.projectsService.update(
      id,
      dto,
    );

  }



  @Patch(':id/inventory')
  @UseGuards(
    JwtAuthGuard,
    PermissionsGuard,
  )
  @Permissions('property.update')
  updateInventory(
    @Param('id') id: string,
  ) {

    return this.projectsService.updateInventory(
      id,
    );

  }



  @Patch(':id/property/:propertyId')
  @UseGuards(
    JwtAuthGuard,
    PermissionsGuard,
  )
  @Permissions('property.update')
  addProperty(
    @Param('id') id: string,
    @Param('propertyId') propertyId: string,
  ) {

    return this.projectsService.addProperty(
      id,
      propertyId,
    );

  }



  @Delete(':id')
  @UseGuards(
    JwtAuthGuard,
    PermissionsGuard,
  )
  @Permissions('property.delete')
  remove(
    @Param('id') id: string,
  ) {

    return this.projectsService.remove(id);

  }

}