"use client";


import {
  useDashboard,
} from "@/features/dashboard/hooks/useDashboard";


import {
  useAgentLeadDashboard,
} from "@/features/leads/hooks/use-lead-dashboard";


import {
  getErrorMessage,
} from "@/lib/errors";


import {
  useAuthStore,
} from "@/store/auth.store";





function StatCard({

title,
value,

}:{

title:string;
value:number|string;

}){


return (

<div className="
rounded-2xl
border
bg-white
p-6
shadow-sm
">


<p className="
text-sm
text-slate-500
">

{title}

</p>


<h2 className="
mt-3
text-4xl
font-black
">

{value}

</h2>


</div>

);


}








export default function DashboardPage(){



const user =
useAuthStore(
(state)=>state.user
);



const isEmployee =
user?.role === "EMPLOYEE";





const admin =
useDashboard();



const agent =
useAgentLeadDashboard();





const data =
isEmployee
?
agent.data
:
admin.data;



const loading =
isEmployee
?
agent.isLoading
:
admin.isLoading;



const error =
isEmployee
?
agent.error
:
admin.error;



const isError =
isEmployee
?
agent.isError
:
admin.isError;






if(loading){

return (

<div className="p-8">

Loading dashboard...

</div>

);

}





if(isError){

return (

<div className="p-8 text-red-500">

{getErrorMessage(error)}

</div>

);

}





return (

<div className="space-y-8">


<div>

<h1 className="
text-4xl
font-black
">

Dashboard

</h1>


<p className="
text-slate-500
mt-2
">

Welcome back 👋

</p>


</div>





{isEmployee ? (

<>


<div className="
grid
gap-6
md:grid-cols-2
xl:grid-cols-6
">


<StatCard

title="My Leads"

value={data?.total ?? 0}

/>


<StatCard

title="Booked"

value={data?.booked ?? 0}

/>



<StatCard

title="Pending Follow Ups"

value={data?.pendingFollowUps ?? 0}

/>



<StatCard

title="Today's Follow Ups"

value={data?.todayFollowUps ?? 0}

/>



<StatCard

title="Pending Visits"

value={data?.pendingVisits ?? 0}

/>



<StatCard

title="Completed Visits"

value={data?.completedVisits ?? 0}

/>


</div>





<div className="
rounded-2xl
border
bg-white
p-6
">


<h2 className="
text-xl
font-bold
">

Conversion Rate

</h2>



<p className="
mt-5
text-5xl
font-black
text-emerald-600
">

{data?.conversionRate ?? 0}%

</p>


</div>


</>


) : (


<>


<div className="
grid
gap-6
md:grid-cols-2
xl:grid-cols-4
">


<StatCard
title="Total Users"
value={data?.totalUsers ?? 0}
/>


<StatCard
title="Projects"
value={data?.totalProjects ?? 0}
/>


<StatCard
title="Properties"
value={data?.totalProperties ?? 0}
/>


<StatCard
title="Leads"
value={data?.totalLeads ?? 0}
/>


</div>


</>


)}



</div>


);


}