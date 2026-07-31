import {
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';

import { FavouritesService } from './favourites.service';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';


@Controller('favourites')
@UseGuards(JwtAuthGuard)
export class FavouritesController {

  constructor(
    private readonly favouritesService: FavouritesService,
  ) {}


  // Add property to favourites
  @Post(':propertyId')
  addFavourite(
    @CurrentUser() user: any,
    @Param('propertyId') propertyId: string,
  ) {

    return this.favouritesService.addFavourite(
      user.id,
      propertyId,
    );

  }



  // Get my saved properties
  @Get()
  getMyFavourites(
    @CurrentUser() user: any,
  ) {

    return this.favouritesService.getMyFavourites(
      user.id,
    );

  }



  // Remove favourite
  @Delete(':propertyId')
  removeFavourite(
    @CurrentUser() user: any,
    @Param('propertyId') propertyId: string,
  ) {

    return this.favouritesService.removeFavourite(
      user.id,
      propertyId,
    );

  }

}