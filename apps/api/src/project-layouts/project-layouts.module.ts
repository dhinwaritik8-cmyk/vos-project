import {
Module,
} from '@nestjs/common';


import {
ProjectLayoutsController,
} from './project-layouts.controller';


import {
ProjectLayoutsService,
} from './project-layouts.service';


import {
PrismaService,
} from '../prisma/prisma.service';



@Module({

controllers:[
ProjectLayoutsController
],


providers:[
ProjectLayoutsService,
PrismaService
],


exports:[
ProjectLayoutsService
]


})
export class ProjectLayoutsModule{}