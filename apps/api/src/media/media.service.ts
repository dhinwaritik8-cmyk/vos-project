import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import {
  PrismaService,
} from '../prisma/prisma.service';

import {
  CreateMediaDto,
} from './dto/create-media.dto';

import {
  unlink,
} from 'fs/promises';

import {
  join,
} from 'path';



@Injectable()
export class MediaService {


  constructor(
    private readonly prisma: PrismaService,
  ) {}



  async create(
    dto: CreateMediaDto,
  ) {


    if (!dto.url) {

      throw new BadRequestException(
  'Media URL required',
);

    }



    const media = await this.prisma.media.create({

      data: {


        type:
          dto.type,


        category:
          dto.category,


        url:
          dto.url,


        fileName:
          dto.fileName,


        originalName:
          dto.originalName,


        mimeType:
          dto.mimeType,


        size:
          dto.size,



        ...(dto.propertyId && {

          property: {

            connect: {

              id:
                dto.propertyId,

            },

          },

        }),



        ...(dto.projectId && {

          project: {

            connect: {

              id:
                dto.projectId,

            },

          },

        }),


      },


    });


    if(
      dto.projectId &&
      dto.category === "PROJECT_COVER"
    ){

      await this.prisma.project.update({

        where:{
          id:dto.projectId,
        },

        data:{
          heroImage:dto.url,
        },

      });

    }


    return media;


  }





  async findAll(){

    return this.prisma.media.findMany({

      orderBy:{
        createdAt:'desc',
      },

    });

  }




  async findByProperty(
    propertyId:string,
  ) {


    const media =
      await this.prisma.media.findMany({

        where:{
          propertyId,
        },

        orderBy:{
          createdAt:'desc',
        },

      });



    return this.groupMedia(media);


  }





  async findByProject(
    projectId:string,
  ) {


    const media =
      await this.prisma.media.findMany({

        where:{
          projectId,
        },

        orderBy:{
          createdAt:'desc',
        },

      });



    return this.groupMedia(media);


  }





  private groupMedia(
    media:any[],
  ) {

    return {

      cover:
        media.filter(
          m => m.category === 'PROJECT_COVER',
        ),


      images:
        media.filter(
          m => m.category === 'PROJECT_GALLERY',
        ),


      videos:
        media.filter(
          m => m.category === 'PROJECT_VIDEO',
        ),


      walkthroughs:
        media.filter(
          m => m.category === 'WALKTHROUGH',
        ),


      virtualTours:
        media.filter(
          m => m.category === 'VIRTUAL_TOUR',
        ),


      models3D:
        media.filter(
          m => m.category === 'MODEL_3D',
        ),


      brochures:
        media.filter(
          m => m.category === 'BROCHURE',
        ),

    };

  }





  async remove(
    id:string,
  ) {


    const media =
      await this.prisma.media.findUnique({

        where:{
          id,
        },

      });



    if(!media){

      throw new NotFoundException(
        'Media not found',
      );

    }



    // delete physical file
    if(media.url){

      const filePath =
        join(
          process.cwd(),
          media.url,
        );


      try{

        await unlink(filePath);

      }
      catch(error){

        // file already missing
      }


    }



    return this.prisma.media.delete({

      where:{
        id,
      },

    });


  }


}