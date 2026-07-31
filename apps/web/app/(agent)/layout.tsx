"use client";

import {
  useProtectedRoute,
} from "@/hooks/use-protected-route";

import Sidebar from "@/components/layout/sidebar";
import TopBar from "@/components/layout/TopBar";


export default function AgentLayout({
children,
}:{
children:React.ReactNode;
}){


const {
isLoading,
isAuthenticated,
}
=
useProtectedRoute([
"EMPLOYEE"
]);


if(
isLoading ||
!isAuthenticated
){

return (
<div className="p-8">
Loading...
</div>
);

}


return (

<div className="min-h-screen bg-slate-100">

<Sidebar />

<div className="lg:ml-72">

<TopBar />

<main className="p-6">
{children}
</main>

</div>

</div>

);

}
