import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { CreateReviewDto } from './dto/create-review.dto';
import { ReviewsService } from './reviews.service';
import { Public } from '../auth/decorators/public.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';


@Controller('reviews')
export class ReviewsController {

  constructor(
    private readonly reviewsService: ReviewsService,
  ) {}



  @Post(':propertyId')
  @UseGuards(JwtAuthGuard)
  create(
    @Param('propertyId') propertyId: string,
    @CurrentUser() user: any,
    @Body() body: CreateReviewDto,
  ) {

    return this.reviewsService.create(
      user.id,
      propertyId,
      body.rating,
      body.comment,
    );

  }



  @Get('property/:propertyId')
  @Public()
  findByProperty(
    @Param('propertyId') propertyId: string,
  ) {

    return this.reviewsService.findByProperty(
      propertyId,
    );

  }



  @Get('property/:propertyId/summary')
  @Public()
  ratingSummary(
    @Param('propertyId') propertyId: string,
  ) {

    return this.reviewsService.ratingSummary(
      propertyId,
    );

  }



  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  remove(
    @Param('id') id: string,
    @CurrentUser() user: any,
  ) {

    return this.reviewsService.remove(
      id,
      user.id,
    );

  }

}