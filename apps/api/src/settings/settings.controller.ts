import { Public } from '../auth/decorators/public.decorator';

import {
  Body,
  Controller,
  Get,
  Param,
  Put,
  UseGuards,
} from '@nestjs/common';

import { SettingsService } from './settings.service';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateSettingsDto } from './dto/update-settings.dto';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@Controller('settings')
export class SettingsController {
  constructor(
    private readonly settingsService: SettingsService,
    private readonly prisma: PrismaService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  async getSettings(
    @CurrentUser() user: any,
  ) {
    return this.settingsService.getSettings();
  }

  @UseGuards(JwtAuthGuard)
  @Put()
  async updateSettings(
    @CurrentUser() user: any,
    @Body() dto: UpdateSettingsDto,
  ) {
    return this.settingsService.updateSettings(
      dto,
    );
  }

 @Public()
@Get('public')
async getPublicSettings() {
  return this.settingsService.getPublicSettings();
}
@Public()
  @Get('home')
async getHome() {
  const settings =
    await this.settingsService.getPublicSettings();

  return {
  settings,

  hero: {
    title:
      "Find Your Dream Property With Confidence",

    subtitle:
      "Discover premium residential plots, luxury villas and commercial properties with complete transparency.",

    primaryButton: {
      text: "Explore Properties",
      href: "/properties",
    },

    secondaryButton: {
      text: "Contact Us",
      href: "/contact",
    },

    backgroundImage:
      (
        await this.prisma.media.findFirst({
          where:{
            category:"HERO",
          },
          orderBy:{
            createdAt:"desc",
          },
        })
      )?.url || "",
  },

  stats: [
    {
      label: "Projects Delivered",
      value: "250+",
    },
    {
      label: "Properties Sold",
      value: "5,000+",
    },
    {
      label: "Happy Customers",
      value: "12,000+",
    },
    {
      label: "Cities Covered",
      value: "15+",
    },
  ],

  about: {
    title:
      "Building Trust Through Premium Real Estate",

    subtitle: "About Us",

    description:
      "Vasundhara Developers delivers premium residential and commercial developments with transparency, legal compliance and long-term investment value.",

    image:
      "/images/about/about.jpg",

    experience: 15,

    features: [
      "Verified & legally approved properties",
      "Transparent documentation process",
      "Dedicated customer support",
      "Investment-focused opportunities",
    ],
  },
  services: [
  {
    title: "Property Sales",
    description:
      "Premium residential and commercial properties across Rajasthan.",
    icon: "home",
  },
  {
    title: "Real Estate Investment",
    description:
      "High-growth investment opportunities with expert guidance.",
    icon: "landmark",
  },
  {
    title: "Property Management",
    description:
      "Complete management solutions for your valuable assets.",
    icon: "building",
  },
  {
    title: "Legal Assistance",
    description:
      "Documentation, registration and legal verification support.",
    icon: "key",
  },
],
whyChooseUs: [
  {
    title: "Verified Properties",
    icon: "shield",
  },
  {
    title: "Trusted Developers",
    icon: "badge",
  },
  {
    title: "On-Time Delivery",
    icon: "clock",
  },
  {
    title: "Complete Transparency",
    icon: "handshake",
  },
],
testimonials: [
  {
    name: "Rahul Sharma",
    city: "Jaipur",
    review:
      "Excellent experience from booking to registration. The entire process was transparent and hassle-free.",
    rating: 5,
  },
  {
    name: "Priya Mehta",
    city: "Ajmer",
    review:
      "Professional team with genuine properties. I found my dream home at a competitive price.",
    rating: 5,
  },
  {
    name: "Amit Verma",
    city: "Udaipur",
    review:
      "Highly recommended for real estate investment. Great customer support and timely updates.",
    rating: 5,
  },
],
faqs: [
  {
    question: "Are all properties legally verified?",
    answer:
      "Yes. Every property listed by Vasundhara Developers undergoes complete legal verification before publication.",
  },
  {
    question: "Do you assist with home loans?",
    answer:
      "Yes. We help customers connect with trusted banking partners for home loan assistance.",
  },
  {
    question: "Can I schedule a site visit?",
    answer:
      "Absolutely. Contact us or submit an enquiry and our team will arrange a convenient site visit.",
  },
  {
    question: "Do you offer commercial properties?",
    answer:
      "Yes. We deal in residential, commercial and investment properties.",
  },
],
};
}
}