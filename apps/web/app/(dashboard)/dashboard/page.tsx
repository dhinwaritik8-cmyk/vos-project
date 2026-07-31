
"use client";

import {useEffect} from "react";
import {useRouter} from "next/navigation";
import {useAuthStore} from "@/store/auth.store";


export default function DashboardPage(){

const router = useRouter();

const user = useAuthStore(
(state)=>state.user
);


useEffect(()=>{

if(!user) return;


switch(user.role){

case "SUPER_ADMIN":
case "ADMIN":
router.replace("/dashboard/admin");
break;


case "MANAGER":
case "EMPLOYEE":
router.replace("/employee-dashboard");
break;


case "CUSTOMER":
router.replace("/customer-dashboard");
break;


default:
router.replace("/login");

}


},[user,router]);


return (
<div className="p-8">
Loading...
</div>
);


}
