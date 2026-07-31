
"use client";

import {useRouter} from "next/navigation";

import {
  useAuthStore,
} from "@/store/auth.store";


export default function Page(){

const router = useRouter();

const {
user,
logout
}=useAuthStore();

function handleLogout(){

logout();

router.push("/login");

}


if(!user){

return (
<div className="p-6">
Loading profile...
</div>
);

}


return (

<div className="space-y-8 p-6">


<div className="rounded-3xl border bg-white p-8 flex items-center justify-between">


<div className="flex items-center gap-5">


<div className="h-20 w-20 rounded-full bg-emerald-600 flex items-center justify-center text-3xl font-black text-white">
{user.firstName?.charAt(0)}
</div>


<div>

<h1 className="text-3xl font-black">
{user.firstName} {user.lastName}
</h1>

<p className="text-slate-500">
{user.role}
</p>

<p className="text-slate-500">
{user.email}
</p>

</div>


</div>


<button
onClick={handleLogout}
className="
rounded-xl
bg-red-600
px-6
py-3
font-bold
text-white
"
>
Logout
</button>


</div>



<div>

<h2 className="text-xl font-black mb-5">
Account Details
</h2>


<div className="grid gap-5 md:grid-cols-2">


<Card
title="Name"
value={`${user.firstName} ${user.lastName}`}
/>


<Card
title="Email"
value={user.email}
/>


<Card
title="Mobile"
value={user.mobile || "-"}
/>


<Card
title="Role"
value={user.role}
/>


</div>

</div>



<div className="rounded-3xl border bg-white p-6">


<h2 className="text-xl font-black mb-4">
Account Actions
</h2>


<div className="flex gap-4 flex-wrap">


<button
className="
rounded-xl
border
px-5
py-3
font-bold
"
>
Edit Profile
</button>


<button
className="
rounded-xl
border
px-5
py-3
font-bold
"
>
Change Password
</button>


</div>


</div>



</div>

);

}



function Card({
title,
value,
}:{
title:string;
value:string;
}){


return(

<div className="rounded-2xl border bg-white p-6">


<p className="text-sm text-slate-500">
{title}
</p>


<p className="mt-2 text-xl font-bold">
{value}
</p>


</div>

);

}
