import {
Controller,
Post,
Get,
Delete,
Patch,
Param,
Body,
UploadedFile,
UseInterceptors,
} from '@nestjs/common';


import {
FileInterceptor,
} from '@nestjs/platform-express';


import {
diskStorage,
} from 'multer';


import {
extname,
} from 'path';


import {
ProjectLayoutsService,
} from './project-layouts.service';



@Controller('project-layouts')
export class ProjectLayoutsController {



constructor(
private readonly service:ProjectLayoutsService
){}






@Post(':projectId')
@UseInterceptors(

FileInterceptor(

'map',

{

storage:diskStorage({

destination:
'./uploads/layouts',


filename:(req,file,cb)=>{


const name =
Date.now()
+
extname(file.originalname);


cb(
null,
name
);


}


})


}

)

)


create(

@Param('projectId')
projectId:string,


@UploadedFile()
file:Express.Multer.File,


@Body('name')
name:string,


){



return this.service.create(

projectId,

name,

`/uploads/layouts/${file.filename}`

);


}




@Post(':layoutId/plots')
createPlot(

@Param('layoutId')
layoutId:string,

@Body()
body:any,

){

return this.service.createPlot(

layoutId,

body

);

}

@Get(':projectId')
findByProject(

@Param('projectId')
projectId:string

){


return this.service.findByProject(
projectId
);


}






@Get('project/:projectId/full')
findFull(

@Param('projectId')
projectId:string,

){

return this.service.findFullByProject(
projectId,
);

}







@Get('single/:id')
findOne(

@Param('id')
id:string

){


return this.service.findOne(id);

}






/*
UPDATE EXISTING PLOT
*/

@Patch('plot/:id')
updatePlot(

@Param('id')
id:string,


@Body()
body:any,

){

return this.service.updatePlot(

id,

body

);

}







/*
DELETE PLOT
*/

@Delete('plot/:id')
deletePlot(

@Param('id')
id:string

){

return this.service.deletePlot(
id
);

}






@Delete(':id')
remove(

@Param('id')
id:string

){


return this.service.remove(id);

}



}