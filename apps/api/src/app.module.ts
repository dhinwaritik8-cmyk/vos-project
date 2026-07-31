import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import {
CustomerDashboardModule
} from './customer-dashboard/customer-dashboard.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { APP_GUARD } from '@nestjs/core';
import { JwtAuthGuard } from './auth/guards/jwt-auth.guard';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { RolesModule } from './roles/roles.module';
import { RefreshTokenModule } from './refresh-token/refresh-token.module';
import { PropertiesModule } from './properties/properties.module';
import { LeadsModule } from './leads/leads.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { FavouritesModule } from './favourites/favourites.module';
import { CustomerModule } from './customer/customer.module';
import { ViewsModule } from './views/views.module';
import { ReviewsModule } from './reviews/reviews.module';
import { ProjectsModule } from './projects/projects.module';
import { MediaModule } from './media/media.module';
import { SettingsModule } from './settings/settings.module';
import { BootstrapModule } from './bootstrap/bootstrap.module';
import {
ProjectLayoutsModule
} from './project-layouts/project-layouts.module';
import { PlotsModule } from './plots/plots.module';
import { BookingModule } from './booking/booking.module';
import { BookingPaymentsModule } from './booking-payments/booking-payments.module';
import { EnquiriesModule } from './enquiries/enquiries.module';
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    PrismaModule,
    AuthModule,
    UsersModule,
    RolesModule,
    RefreshTokenModule,
    CustomerDashboardModule,
    PropertiesModule,
    LeadsModule,
    DashboardModule,
    FavouritesModule,
    CustomerModule,
    ViewsModule,
    ReviewsModule,
    ProjectsModule,
    MediaModule,
    SettingsModule,
    BootstrapModule,
    ProjectLayoutsModule,
    PlotsModule,
    BookingModule,
    BookingPaymentsModule,
    EnquiriesModule,
  ],

  controllers: [AppController],

  providers: [
  AppService,
  {
    provide: APP_GUARD,
    useClass: JwtAuthGuard,
  },
],
})
export class AppModule {}