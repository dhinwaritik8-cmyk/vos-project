
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { UpdateSettingsDto } from './dto/update-settings.dto';


@Injectable()
export class SettingsService {

  constructor(
    private readonly prisma: PrismaService,
  ) {}



  private async ensureSettings() {

    let settings =
      await this.prisma.setting.findFirst();


    if(!settings){

      settings =
        await this.prisma.setting.create({

          data:{
            companyName: "VOS",
          },

        });

    }


    return settings;

  }





  async getSettings(){

    return this.ensureSettings();

  }





  async updateSettings(
    dto: UpdateSettingsDto,
  ){

    const settings =
      await this.ensureSettings();


    return this.prisma.setting.update({

      where:{
        id: settings.id,
      },

      data:dto,

    });

  }





  async getPublicSettings(
    organizationId?: string,
  ){

    const settings =
      await this.ensureSettings();


    return {

      companyName: settings.companyName,

      logo: settings.logo,

      favicon: settings.favicon,


      phone: settings.phone,

      email: settings.email,

      website: settings.website,

      address: settings.address,


      facebook: settings.facebook,

      instagram: settings.instagram,

      linkedin: settings.linkedin,

      youtube: settings.youtube,

      whatsapp: settings.whatsapp,

    };

  }

}
