import {
  Controller,
  Get,
  UseGuards,
} from '@nestjs/common';

import { DashboardService } from './dashboard.service';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../auth/guards/permissions.guard';

import { Permissions } from '../auth/decorators/permissions.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';


@Controller('dashboard')
export class DashboardController {

  constructor(
    private readonly dashboardService: DashboardService,
  ) {}


  // Admin dashboard
  @Get('admin')
  @UseGuards(
    JwtAuthGuard,
    PermissionsGuard,
  )
  @Permissions('dashboard.view')
  adminDashboard() {

    return this.dashboardService.adminDashboard();

  }

@Get('properties')
@UseGuards(
  JwtAuthGuard,
  PermissionsGuard,
)
@Permissions('dashboard.view')
propertyAnalytics(
  @CurrentUser() user: any,
) {

  return this.dashboardService.propertyAnalytics(
    user.id,
  );

}
@Get('agent/analytics')
@UseGuards(
  JwtAuthGuard,
  PermissionsGuard,
)
@Permissions('dashboard.view')
agentAnalytics(
  @CurrentUser() user: any,
) {

  return this.dashboardService.agentAnalytics(
    user.id,
  );

}
@Get('agent/leads')
@UseGuards(
  JwtAuthGuard,
  PermissionsGuard,
)
@Permissions('dashboard.view')
leadAnalytics(
  @CurrentUser() user: any,
) {

  return this.dashboardService.leadAnalytics(
    user.id,
  );

}
  // Agent dashboard
  @Get('agent')
  @UseGuards(
    JwtAuthGuard,
    PermissionsGuard,
  )
  @Permissions('dashboard.view')
  agentDashboard(
    @CurrentUser() user: any,
  ) {

    return this.dashboardService.agentDashboard(
      user.id,
    );

  }

}