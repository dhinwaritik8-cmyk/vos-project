import axios, {
  AxiosError,
  InternalAxiosRequestConfig,
} from "axios";

import {
  useAuthStore,
} from "@/store/auth.store";


export const api = axios.create({

  baseURL:
    process.env.NEXT_PUBLIC_API_URL ||
    "${process.env.NEXT_PUBLIC_API_URL}",

});



let isRefreshing = false;


let failedQueue: {

  resolve:(token:string)=>void;

  reject:(error:unknown)=>void;

}[] = [];



const processQueue = (

  error:unknown,

  token?:string,

)=>{


failedQueue.forEach((promise:any)=>{


if(error){

promise.reject(error);

}
else{

promise.resolve(token!);

}


});


failedQueue=[];


};


api.interceptors.request.use(

(config:InternalAxiosRequestConfig)=>{


const token =
useAuthStore
.getState()
.accessToken;



if(
  token &&
  !config.url?.includes("/auth/login")
){

config.headers.Authorization =
`Bearer ${token}`;

}


return config;


}

);







api.interceptors.response.use(


(response)=>response,



async(error:AxiosError)=>{


const originalRequest =
error.config as
(
InternalAxiosRequestConfig & {
_retry?:boolean;
}
)
| undefined;




if(
!originalRequest
){

return Promise.reject(error);

}




if(

originalRequest.url?.includes(
"/auth/refresh"
)

){

return Promise.reject(error);

}




if(
error.response?.status !== 401
){

return Promise.reject(error);

}




if(originalRequest._retry){

return Promise.reject(error);

}




if(isRefreshing){


return new Promise(
(resolve,reject)=>{


failedQueue.push({

resolve:(token)=>{


originalRequest.headers.Authorization =
`Bearer ${token}`;


resolve(
api(originalRequest)
);


},


reject,


});


});


}




originalRequest._retry=true;

isRefreshing=true;



try{


const auth =
useAuthStore.getState();



if(!auth.refreshToken){


auth.logout();


return Promise.reject(error);


}




const {data}=

await axios.post(

`${process.env.NEXT_PUBLIC_API_URL}/auth/refresh`,

{

refreshToken:
auth.refreshToken,

}

);





auth.setTokens(

data.accessToken,

data.refreshToken,

);




processQueue(

null,

data.accessToken

);




originalRequest.headers.Authorization =

`Bearer ${data.accessToken}`;





return api(originalRequest);




}

catch(err){


processQueue(err);


useAuthStore
.getState()
.logout();



return Promise.reject(err);



}

finally{


isRefreshing=false;


}



}


);



export default api;