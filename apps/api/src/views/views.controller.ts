import {
  Controller,
  Get,
  Param,
  Post,
  Req,
} from '@nestjs/common';
import { Public } from '../auth/decorators/public.decorator';
import { ViewsService } from './views.service';
import { CurrentUser } from '../auth/decorators/current-user.decorator';


@Controller('views')
export class ViewsController {

  constructor(
    private readonly viewsService: ViewsService,
  ) {}



  @Post(':propertyId')
  @Public()
  addView(
    @Param('propertyId') propertyId: string,
    @Req() req: any,
    @CurrentUser() user?: any,
  ) {

    return this.viewsService.addView(
      propertyId,
      user?.id,
      req.ip,
    );

  }



  @Get(':propertyId/count')
  @Public()
  getPropertyViews(
    @Param('propertyId') propertyId: string,
  ) {

    return this.viewsService.getPropertyViews(
      propertyId,
    );

  }



  @Get(':propertyId/recent')
  @Public()
  getRecentViews(
    @Param('propertyId') propertyId: string,
  ) {

    return this.viewsService.getRecentViews(
      propertyId,
    );

  }

}