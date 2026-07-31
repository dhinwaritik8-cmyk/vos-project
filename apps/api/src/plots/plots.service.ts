import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePlotDto } from './dto/create-plot.dto';


@Injectable()
export class PlotsService {


constructor(
private prisma:PrismaService
){}



create(dto:CreatePlotDto){


return this.prisma.plot.create({

data:{

plotNumber:dto.plotNumber,

area:dto.area,

price:dto.price,

facing:dto.facing,

layout:{
connect:{
id:dto.layoutId
}
},

geometry:dto.geometry

}

});


}



findByLayout(
layoutId:string
){

return this.prisma.plot.findMany({

where:{
layoutId
},

orderBy:{
plotNumber:"asc"
}

});


}


}