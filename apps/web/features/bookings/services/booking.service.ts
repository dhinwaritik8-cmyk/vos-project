
import {api} from "@/lib/axios";


export const bookingService={


async getAll(){

 const {data}=await api.get(
  "/booking"
 );

 return data;

},


async getById(id:string){

 const {data}=await api.get(
  `/booking/${id}`
 );

 return data;

},


async getByProject(projectId:string){

 const {data}=await api.get(
  `/booking/project/${projectId}`
 );

 return data;

},


async update(
 id:string,
 data:any
){

const {data:response}=await api.patch(
 `/booking/${id}`,
 data
);

return response;

}


};
