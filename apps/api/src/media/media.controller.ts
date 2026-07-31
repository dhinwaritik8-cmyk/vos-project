import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';


import {
  FileInterceptor,
} from '@nestjs/platform-express';


import {
  mediaUploadConfig,
} from './multer/media-upload.config';


import {
  Public,
} from '../auth/decorators/public.decorator';


import {
  MediaService,
} from './media.service';


import {
  CreateMediaDto,
} from './dto/create-media.dto';


import {
  JwtAuthGuard,
} from '../auth/guards/jwt-auth.guard';


import {
  PermissionsGuard,
} from '../auth/guards/permissions.guard';


import {
  Permissions,
} from '../auth/decorators/permissions.decorator';



@Controller('media')
export class MediaController {


  constructor(
    private readonly mediaService: MediaService,
  ) {}



  @Post('upload')
  @UseGuards(
    JwtAuthGuard,
    PermissionsGuard,
  )
  @Permissions('media.create')
  @UseInterceptors(
    FileInterceptor(
      'file',
      mediaUploadConfig,
    ),
  )
  async upload(

    @UploadedFile()
    file: Express.Multer.File,


    @Body()
    dto: Omit<CreateMediaDto, 'url'>,

  ) {


    if (!file) {

      throw new BadRequestException(
        'File is required',
      );

    }



    return this.mediaService.create({

      type: dto.type,

      category:
        dto.category,

      propertyId:
        dto.propertyId,

      projectId:
        dto.projectId,

      url:
        `/uploads/media/${file.filename}`,

      fileName:
        file.filename,

      originalName:
        file.originalname,

      mimeType:
        file.mimetype,

      size:
        file.size,

    });


  }




  @Get()
  @UseGuards(
    JwtAuthGuard,
    PermissionsGuard,
  )
  @Permissions('media.view')
  findAll(){

    return this.mediaService.findAll();

  }




  @Get('property/:id')
  @Public()
  findByProperty(
    @Param('id') id:string,
  ) {

    return this.mediaService.findByProperty(id);

  }




  @Get('project/:id')
  @Public()
  findByProject(
    @Param('id') id:string,
  ) {

    return this.mediaService.findByProject(id);

  }




  @Delete(':id')
  @UseGuards(
    JwtAuthGuard,
    PermissionsGuard,
  )
  @Permissions('property.delete')
  remove(
    @Param('id') id:string,
  ) {

    return this.mediaService.remove(id);

  }


}