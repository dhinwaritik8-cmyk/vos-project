import {
  BadRequestException,
} from '@nestjs/common';

import {
  diskStorage,
} from 'multer';

import {
  extname,
} from 'path';



export const mediaUploadConfig = {


  storage: diskStorage({

    destination:
      './uploads/media',


    filename:
      (req, file, callback) => {


        const uniqueName =
          Date.now() +
          '-' +
          Math.round(
            Math.random() * 1e9,
          ) +
          extname(
            file.originalname,
          );


        callback(
          null,
          uniqueName,
        );


      },

  }),



  limits: {

    fileSize:
      50 * 1024 * 1024,

  },



  fileFilter:

    (req, file, callback) => {


      const category = req.body.category;

      console.log("MEDIA BODY:", req.body);
      console.log("MEDIA FILE:", file.originalname);


      const rules = {

        GENERAL: [
          'image/jpeg',
          'image/png',
          'image/webp',
        ],

        LOGO: [
          'image/jpeg',
          'image/png',
          'image/webp',
        ],

        FAVICON: [
          'image/png',
          'image/x-icon',
        ],

        HERO: [
          'image/jpeg',
          'image/png',
          'image/webp',
        ],

        ABOUT: [
          'image/jpeg',
          'image/png',
          'image/webp',
        ],

        PROJECT_COVER: [
          'image/jpeg',
          'image/png',
          'image/webp',
        ],

        PROJECT_GALLERY: [
          'image/jpeg',
          'image/png',
          'image/webp',
        ],

        PROJECT_VIDEO: [
          'video/mp4',
        ],

        WALKTHROUGH: [
          'video/mp4',
        ],

        VIRTUAL_TOUR: [
          'video/mp4',
          'model/gltf-binary',
          'model/gltf+json',
        ],

        MODEL_3D: [
          'model/gltf-binary',
          'model/gltf+json',
        ],

        BROCHURE: [
          'application/pdf',
        ],

      };


      if(
        !category ||
        !rules[category]
      ){

        return callback(

          new BadRequestException(
            'Invalid media category',
          ),

          false,

        );

      }



      if(
        !rules[category].includes(
          file.mimetype
        )
      ){

        return callback(

          new BadRequestException(
            `Invalid file for ${category}`,
          ),

          false,

        );

      }



      callback(
        null,
        true,
      );


    },

};