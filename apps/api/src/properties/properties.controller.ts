import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UploadedFiles,
  UseGuards,
  Query,
  UseInterceptors,
} from '@nestjs/common';

import { Public } from '../auth/decorators/public.decorator';

import {
  FilesInterceptor,
} from '@nestjs/platform-express';

import {
  diskStorage,
} from 'multer';

import {
  extname,
} from 'path';


import { PropertiesService } from './properties.service';

import { CreatePropertyDto } from './dto/create-property.dto';
import { UpdatePropertyDto } from './dto/update-property.dto';


import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../auth/guards/permissions.guard';

import { Permissions } from '../auth/decorators/permissions.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';



@Controller('properties')
export class PropertiesController {

  constructor(
    private readonly propertiesService: PropertiesService,
  ) {}



  // Public property listing
  @Get()
  @Public()
  findAll(
    @Query('location') location?: string,
    @Query('type') type?: string,
    @Query('status') status?: string,
    @Query('minPrice') minPrice?: string,
    @Query('maxPrice') maxPrice?: string,
    @Query('bedrooms') bedrooms?: string,
  ) {

    return this.propertiesService.findAll({

      location,

      type,

      status,

      minPrice: minPrice
        ? Number(minPrice)
        : undefined,

      maxPrice: maxPrice
        ? Number(maxPrice)
        : undefined,

      bedrooms: bedrooms
        ? Number(bedrooms)
        : undefined,

    });

  }

// Project inventory
@Get('project/:projectId')
@Public()
findByProject(
  @Param('projectId') projectId:string,
){

  return this.propertiesService.findByProject(
    projectId,
  );

}

  // Public single property
  @Get(':id')
  @Public()
  findOne(
    @Param('id') id: string,
  ) {

    return this.propertiesService.findOne(id);

  }



  // Create property
  @Post()
  @UseGuards(
    JwtAuthGuard,
    PermissionsGuard,
  )
  @Permissions('property.create')
  create(
    @Body() dto: CreatePropertyDto,
    @CurrentUser() user: any,
  ) {

return this.propertiesService.create(
  dto,
  user.id,
);
  }



  // Update property
  @Patch(':id')
  @UseGuards(
    JwtAuthGuard,
    PermissionsGuard,
  )
  @Permissions('property.update')
  update(
    @Param('id') id: string,
    @Body() dto: UpdatePropertyDto,
  ) {

    return this.propertiesService.update(
      id,
      dto,
    );

  }



  // Update property status
  @Patch(':id/status')
  @UseGuards(
    JwtAuthGuard,
    PermissionsGuard,
  )
  @Permissions('property.update')
  updateStatus(
    @Param('id') id: string,
    @Body('status') status: string,
  ) {

    return this.propertiesService.updateStatus(
      id,
      status,
    );

  }



  // Upload property images
  @Post(':id/images')
  @UseGuards(
    JwtAuthGuard,
    PermissionsGuard,
  )
  @Permissions('property.update')
  @UseInterceptors(
    FilesInterceptor(
      'images',
      10,
      {
        storage: diskStorage({

          destination:
            './uploads/properties',

          filename:
            (req, file, callback) => {

              const uniqueName =
                Date.now() +
                extname(file.originalname);


              callback(
                null,
                uniqueName,
              );

            },

        }),
      },
    ),
  )
  uploadImages(
    @Param('id') id: string,
    @UploadedFiles()
    files: Express.Multer.File[],
  ) {

    const imagePaths =
      files.map(
        file =>
          `/uploads/properties/${file.filename}`,
      );


    return this.propertiesService.addImages(
      id,
      imagePaths,
    );

  }



  // Delete property
  @Delete(':id')
  @UseGuards(
    JwtAuthGuard,
    PermissionsGuard,
  )
  @Permissions('property.delete')
  remove(
    @Param('id') id: string,
  ) {

    return this.propertiesService.remove(id);

  }

}