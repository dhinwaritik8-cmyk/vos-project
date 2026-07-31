import {
Injectable,
NotFoundException,
} from '@nestjs/common';


import {
PrismaService,
} from '../prisma/prisma.service';



@Injectable()
export class ProjectLayoutsService {


constructor(
private prisma:PrismaService
){}






async create(
projectId:string,
name:string,
mapUrl:string,
){


const project =
await this.prisma.project.findUnique({

where:{
id:projectId
}

});


if(!project){

throw new NotFoundException(
"Project not found"
);

}



return this.prisma.projectLayout.create({

data:{


projectId,

name,

mapUrl,


}


});


}







async findByProject(
projectId:string
){


return this.prisma.projectLayout.findMany({

where:{
projectId
},


include:{

plots:true

},


orderBy:{
createdAt:"desc"
}


});


}







async findOne(
id:string
){


return this.prisma.projectLayout.findUnique({

where:{
id
},


include:{

plots:{
include:{
property:true
}

}

}


});


}







async findFullByProject(
projectId:string,
){


return this.prisma.projectLayout.findFirst({

where:{
projectId,
},


include:{


plots:{


include:{


property:true


}


}


},


});


}






async createPlot(

layoutId:string,

data:any,

){


const layout =
await this.prisma.projectLayout.findUnique({

where:{
id:layoutId
}

});


if(!layout){

throw new NotFoundException(
"Layout not found"
);

}



return this.prisma.plot.create({

data:{


layoutId,


plotNumber:
data.plotNumber,


propertyId:
data.propertyId || null,


area:
data.area,


price:
data.price,


facing:
data.facing,


geometry:
data.geometry,


}


});


}

/*
UPDATE EXISTING PLOT
*/

async updatePlot(

id:string,

data:any,

){



const plot =
await this.prisma.plot.findUnique({

where:{
id
}

});



if(!plot){

throw new NotFoundException(
"Plot not found"
);

}




return this.prisma.plot.update({

where:{
id
},


data:{


plotNumber:
data.plotNumber,


propertyId:
data.propertyId || null,


area:
data.area,


price:
data.price,


facing:
data.facing,


geometry:
data.geometry,


status:
data.status,


}


});

}








/*
DELETE PLOT
*/

async deletePlot(

id:string,

){


const plot =
await this.prisma.plot.findUnique({

where:{
id
}

});


if(!plot){

throw new NotFoundException(
"Plot not found"
);

}



return this.prisma.plot.delete({

where:{
id
}

});


}







async remove(
id:string
){


return this.prisma.projectLayout.delete({

where:{
id
}

});


}



}