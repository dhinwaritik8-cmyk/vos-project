"use client";


import {
  useEffect,
} from "react";


import {
  useRouter,
} from "next/navigation";


import {
  useAuthStore,
} from "@/store/auth.store";





export function useProtectedRoute(
allowedRoles?:string[]
){



const router =
useRouter();



const {

user,

isAuthenticated,

isLoading,

} =
useAuthStore();






useEffect(()=>{


if(isLoading){

return;

}





if(!isAuthenticated){

router.replace("/login");

return;

}





if(

allowedRoles &&

allowedRoles.length > 0 &&

!allowedRoles.includes(
user?.role || ""
)

){




if(user?.role === "SUPER_ADMIN"){

router.replace("/dashboard");

}

else if(user?.role === "EMPLOYEE"){

router.replace("/dashboard");

}

else if(user?.role === "CUSTOMER"){

router.replace("/customer-dashboard");

}

else{

router.replace("/login");

}


}




},[

isLoading,

isAuthenticated,

user,

router,

allowedRoles,

]);






return {


isAuthenticated,

isLoading,

user,


};


}